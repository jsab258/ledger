// fsrtest: what does AMD's own enlarger (FSR 4.1.2, and 3.1 beside it) cost on this card,
// and what does it make of pictures drawn by our own renderer?
// Plain Vulkan, no window, no engine. AMD's two signed files are fetched from AMD's own GitHub page
// by FSR-TEST.bat; only their public interface (ffx_api.h, ffx_upscale.h) is used.
//
// fsrtest.exe [--out 3440x1440] [--runs 3] [--count 240] [--frames FOLDER] [--write FOLDER] [--only 4.1]
// Without --frames it makes a moving test pattern itself.
#include <windows.h>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <string>
#include <vector>
#include <algorithm>
#define VK_NO_PROTOTYPES
#include <vulkan/vulkan.h>
#include "api/include/vk/ffx_api_vk.h"
#include "upscalers/include/ffx_upscale.h"

#define VK_FUNCS(X) \
 X(vkDestroyInstance) X(vkEnumeratePhysicalDevices) X(vkGetPhysicalDeviceProperties2) X(vkGetPhysicalDeviceFeatures2) \
 X(vkGetPhysicalDeviceQueueFamilyProperties) X(vkGetPhysicalDeviceMemoryProperties) X(vkEnumerateDeviceExtensionProperties) \
 X(vkCreateDevice) X(vkGetDeviceProcAddr) X(vkGetDeviceQueue) X(vkCreateCommandPool) X(vkAllocateCommandBuffers) \
 X(vkBeginCommandBuffer) X(vkEndCommandBuffer) X(vkResetCommandBuffer) X(vkQueueSubmit) X(vkDeviceWaitIdle) X(vkQueueWaitIdle) \
 X(vkCreateImage) X(vkDestroyImage) X(vkGetImageMemoryRequirements) X(vkAllocateMemory) X(vkFreeMemory) X(vkBindImageMemory) \
 X(vkCreateBuffer) X(vkDestroyBuffer) X(vkGetBufferMemoryRequirements) X(vkBindBufferMemory) X(vkMapMemory) X(vkUnmapMemory) \
 X(vkCmdPipelineBarrier) X(vkCmdCopyBufferToImage) X(vkCmdCopyImageToBuffer) X(vkCmdBlitImage) X(vkCmdClearColorImage) \
 X(vkCreateQueryPool) X(vkCmdResetQueryPool) X(vkCmdWriteTimestamp) X(vkGetQueryPoolResults) X(vkDestroyQueryPool)
#define X(n) static PFN_##n n;
VK_FUNCS(X)
#undef X
static PFN_vkGetInstanceProcAddr gipa;

static VkInstance inst; static VkPhysicalDevice phys; static VkDevice dev; static VkQueue queue; static uint32_t family;
static VkCommandPool pool; static VkCommandBuffer cmd; static VkPhysicalDeviceMemoryProperties memProps;
static float tsPeriod = 1; static std::string deviceName, driverText;

static void die(const char* what, int code) { printf("STOPPED: %s (code %d)\n", what, code); fflush(stdout); ExitProcess(2); }
#define VK(call) do { VkResult r_ = (call); if (r_ != VK_SUCCESS) die(#call, (int)r_); } while (0)

static uint32_t memType(uint32_t bits, VkMemoryPropertyFlags want) {
  for (uint32_t i = 0; i < memProps.memoryTypeCount; i++)
    if ((bits & (1u << i)) && (memProps.memoryTypes[i].propertyFlags & want) == want) return i;
  die("no fitting graphics memory", 0); return 0;
}

struct Img { VkImage image; VkDeviceMemory mem; VkImageCreateInfo info; VkImageLayout layout; };
static Img makeImage(uint32_t w, uint32_t h, VkFormat f, VkImageUsageFlags usage) {
  Img i; memset(&i, 0, sizeof i);
  i.info.sType = VK_STRUCTURE_TYPE_IMAGE_CREATE_INFO; i.info.imageType = VK_IMAGE_TYPE_2D; i.info.format = f;
  i.info.extent.width = w; i.info.extent.height = h; i.info.extent.depth = 1; i.info.mipLevels = 1; i.info.arrayLayers = 1;
  i.info.samples = VK_SAMPLE_COUNT_1_BIT; i.info.tiling = VK_IMAGE_TILING_OPTIMAL; i.info.usage = usage;
  VK(vkCreateImage(dev, &i.info, 0, &i.image));
  VkMemoryRequirements r; vkGetImageMemoryRequirements(dev, i.image, &r);
  VkMemoryAllocateInfo a; memset(&a, 0, sizeof a); a.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO; a.allocationSize = r.size;
  a.memoryTypeIndex = memType(r.memoryTypeBits, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
  VK(vkAllocateMemory(dev, &a, 0, &i.mem)); VK(vkBindImageMemory(dev, i.image, i.mem, 0));
  i.layout = VK_IMAGE_LAYOUT_UNDEFINED; return i;
}
static void freeImage(Img& i) { vkDestroyImage(dev, i.image, 0); vkFreeMemory(dev, i.mem, 0); i.image = 0; }

struct Buf { VkBuffer buffer; VkDeviceMemory mem; void* map; VkDeviceSize size; };
static Buf makeBuffer(VkDeviceSize size, VkBufferUsageFlags usage, bool readBack) {
  Buf b; memset(&b, 0, sizeof b); b.size = size;
  VkBufferCreateInfo c; memset(&c, 0, sizeof c); c.sType = VK_STRUCTURE_TYPE_BUFFER_CREATE_INFO; c.size = size; c.usage = usage;
  VK(vkCreateBuffer(dev, &c, 0, &b.buffer));
  VkMemoryRequirements r; vkGetBufferMemoryRequirements(dev, b.buffer, &r);
  VkMemoryAllocateInfo a; memset(&a, 0, sizeof a); a.sType = VK_STRUCTURE_TYPE_MEMORY_ALLOCATE_INFO; a.allocationSize = r.size;
  VkMemoryPropertyFlags want = VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT;
  (void)readBack; a.memoryTypeIndex = memType(r.memoryTypeBits, want);
  VK(vkAllocateMemory(dev, &a, 0, &b.mem)); VK(vkBindBufferMemory(dev, b.buffer, b.mem, 0));
  VK(vkMapMemory(dev, b.mem, 0, size, 0, &b.map)); return b;
}
static void freeBuffer(Buf& b) { vkUnmapMemory(dev, b.mem); vkDestroyBuffer(dev, b.buffer, 0); vkFreeMemory(dev, b.mem, 0); b.buffer = 0; }

static void begin() {
  VK(vkResetCommandBuffer(cmd, 0));
  VkCommandBufferBeginInfo b; memset(&b, 0, sizeof b); b.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_BEGIN_INFO;
  b.flags = VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT; VK(vkBeginCommandBuffer(cmd, &b));
}
static void submit() {
  VK(vkEndCommandBuffer(cmd));
  VkSubmitInfo s; memset(&s, 0, sizeof s); s.sType = VK_STRUCTURE_TYPE_SUBMIT_INFO; s.commandBufferCount = 1; s.pCommandBuffers = &cmd;
  VK(vkQueueSubmit(queue, 1, &s, VK_NULL_HANDLE)); VK(vkQueueWaitIdle(queue));
}
static void to(Img& i, VkImageLayout l) {
  VkImageMemoryBarrier b; memset(&b, 0, sizeof b); b.sType = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
  b.srcAccessMask = VK_ACCESS_MEMORY_WRITE_BIT; b.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
  b.oldLayout = i.layout; b.newLayout = l; b.srcQueueFamilyIndex = b.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED; b.image = i.image;
  b.subresourceRange.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT; b.subresourceRange.levelCount = 1; b.subresourceRange.layerCount = 1;
  vkCmdPipelineBarrier(cmd, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0, 0, 0, 0, 0, 1, &b); i.layout = l;
}
static void upload(Img& i, Buf& b) {
  to(i, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL);
  VkBufferImageCopy c; memset(&c, 0, sizeof c); c.imageSubresource.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT; c.imageSubresource.layerCount = 1;
  c.imageExtent = i.info.extent; vkCmdCopyBufferToImage(cmd, b.buffer, i.image, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, 1, &c);
  to(i, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL);
}

static uint16_t half(float v) {
  uint32_t x; memcpy(&x, &v, 4); uint32_t s = (x >> 16) & 0x8000; int e = (int)((x >> 23) & 255) - 112; uint32_t m = x & 0x7fffff;
  if (e <= 0) return (uint16_t)s; if (e >= 31) return (uint16_t)(s | 0x7bff); return (uint16_t)(s | (e << 10) | (m >> 13));
}
static float unhalf(uint16_t h) {
  uint32_t s = (h & 0x8000u) << 16, e = (h >> 10) & 31, m = h & 1023, x;
  if (e == 0) { float f = m / 16777216.0f; return s ? -f : f; }
  x = s | ((e + 112) << 23) | (m << 13); float f; memcpy(&f, &x, 4); return f;
}

// One drawn picture: brightness before the tone curve, depth, movement, and the small shake of the camera.
#pragma pack(push, 1)
struct Head { char magic[8]; uint32_t w, h; float jx, jy, camNear, camFar, fovY, ms; };
#pragma pack(pop)
struct Frame { Head head; std::vector<uint16_t> colour; std::vector<float> depth; std::vector<uint16_t> motion; };

static float halton(int i, int b) { float f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i /= b; } return r; }

static void pattern(Frame& f, uint32_t w, uint32_t h, int n) { // thin railings, a checked road and a slow walk sideways
  memcpy(f.head.magic, "LEDGFRM1", 8); f.head.w = w; f.head.h = h; f.head.jx = halton(n % 32 + 1, 2) - 0.5f; f.head.jy = halton(n % 32 + 1, 3) - 0.5f;
  f.head.camNear = 0.1f; f.head.camFar = 1000; f.head.fovY = 0.9f; f.head.ms = 16.67f;
  f.colour.resize((size_t)w * h * 4); f.depth.resize((size_t)w * h); f.motion.resize((size_t)w * h * 2);
  float shift = 1.7f * n; // pixels a picture, sideways
  for (uint32_t y = 0; y < h; y++) for (uint32_t x = 0; x < w; x++) {
    float px = x + 0.5f - f.head.jx + shift, py = y + 0.5f - f.head.jy; float r, g, b, d;
    if (py > h * 0.55f) { float z = h * 0.45f / (py - h * 0.55f + 1.0f); int c = ((int)floorf(px * z / 40) + (int)floorf(z * 8)) & 1; r = g = b = c ? 0.30f : 0.06f; d = 0.1f / (1.5f * z + 0.1f); }
    else { r = 0.35f; g = 0.5f; b = 0.9f; d = 0.00015f; if (fmodf(px, 23.0f) < 1.3f && py > h * 0.35f) { r = g = b = 0.01f; d = 0.02f; } if (fmodf(px + py * 0.4f, 211.0f) < 0.8f) { r = 4.0f; g = 3.0f; b = 1.5f; d = 0.02f; } }
    size_t i = (size_t)y * w + x; f.colour[i * 4] = half(r); f.colour[i * 4 + 1] = half(g); f.colour[i * 4 + 2] = half(b); f.colour[i * 4 + 3] = half(1);
    f.depth[i] = d; f.motion[i * 2] = half(1.7f / w); f.motion[i * 2 + 1] = 0; // where this point was one picture ago, in parts of the picture
  }
}
static bool readFrame(const std::string& folder, int n, Frame& f) {
  char name[600]; snprintf(name, sizeof name, "%s\\frame_%03d.bin", folder.c_str(), n); FILE* p = fopen(name, "rb"); if (!p) return false;
  bool ok = fread(&f.head, sizeof(Head), 1, p) == 1 && !memcmp(f.head.magic, "LEDGFRM1", 8);
  if (ok) { size_t c = (size_t)f.head.w * f.head.h; f.colour.resize(c * 4); f.depth.resize(c); f.motion.resize(c * 2);
    ok = fread(f.colour.data(), 2, c * 4, p) == c * 4 && fread(f.depth.data(), 4, c, p) == c && fread(f.motion.data(), 2, c * 2, p) == c * 2; }
  fclose(p); return ok;
}

static void writeBmp(const std::string& name, const uint16_t* rgba, uint32_t w, uint32_t h) {
  uint32_t row = (w * 3 + 3) & ~3u; std::vector<uint8_t> d(54 + (size_t)row * h); uint8_t* p = d.data(); uint32_t size = (uint32_t)d.size();
  p[0] = 'B'; p[1] = 'M'; memcpy(p + 2, &size, 4); uint32_t off = 54, hs = 40; memcpy(p + 10, &off, 4); memcpy(p + 14, &hs, 4);
  int32_t iw = (int32_t)w, ih = (int32_t)h; memcpy(p + 18, &iw, 4); memcpy(p + 22, &ih, 4); p[26] = 1; p[28] = 24;
  for (uint32_t y = 0; y < h; y++) for (uint32_t x = 0; x < w; x++) for (int c = 0; c < 3; c++) {
    float v = unhalf(rgba[((size_t)y * w + x) * 4 + 2 - c]); if (!(v > 0)) v = 0;
    v = (v * (2.51f * v + 0.03f)) / (v * (2.43f * v + 0.59f) + 0.14f); if (v > 1) v = 1;
    v = v <= 0.0031308f ? v * 12.92f : 1.055f * powf(v, 1 / 2.4f) - 0.055f; p[54 + (size_t)(h - 1 - y) * row + x * 3 + c] = (uint8_t)(v * 255 + 0.5f);
  }
  FILE* o = fopen(name.c_str(), "wb"); if (o) { fwrite(d.data(), 1, d.size(), o); fclose(o); }
}

static void ffxSays(uint32_t type, const wchar_t* m) { static int n; if (n++ < 40) printf("  AMD's file says (%s): %ls\n", type == 0 ? "error" : "note", m); }

static void initVulkan() {
  HMODULE v = LoadLibraryA("vulkan-1.dll"); if (!v) die("vulkan-1.dll is missing (graphics driver too old?)", 0);
  gipa = (PFN_vkGetInstanceProcAddr)(void*)GetProcAddress(v, "vkGetInstanceProcAddr");
  PFN_vkCreateInstance mk = (PFN_vkCreateInstance)gipa(0, "vkCreateInstance");
  VkApplicationInfo a; memset(&a, 0, sizeof a); a.sType = VK_STRUCTURE_TYPE_APPLICATION_INFO; a.apiVersion = VK_API_VERSION_1_3;
  VkInstanceCreateInfo c; memset(&c, 0, sizeof c); c.sType = VK_STRUCTURE_TYPE_INSTANCE_CREATE_INFO; c.pApplicationInfo = &a; VK(mk(&c, 0, &inst));
#define X(n) n = (PFN_##n)gipa(inst, #n); if (!n) die("missing " #n, 0);
  VK_FUNCS(X)
#undef X
  uint32_t n = 0; vkEnumeratePhysicalDevices(inst, &n, 0); std::vector<VkPhysicalDevice> ds(n); vkEnumeratePhysicalDevices(inst, &n, ds.data()); if (!n) die("no graphics card with Vulkan", 0);
  int best = -1; for (uint32_t i = 0; i < n; i++) {
    VkPhysicalDeviceDriverProperties dp; memset(&dp, 0, sizeof dp); dp.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_DRIVER_PROPERTIES;
    VkPhysicalDeviceProperties2 p; memset(&p, 0, sizeof p); p.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_PROPERTIES_2; p.pNext = &dp; vkGetPhysicalDeviceProperties2(ds[i], &p);
    int score = p.properties.deviceType == VK_PHYSICAL_DEVICE_TYPE_DISCRETE_GPU ? 2 : p.properties.deviceType == VK_PHYSICAL_DEVICE_TYPE_INTEGRATED_GPU ? 1 : 0;
    printf("card %u: %s, driver %s %s\n", i, p.properties.deviceName, dp.driverName, dp.driverInfo);
    if (score > best) { best = score; phys = ds[i]; tsPeriod = p.properties.limits.timestampPeriod; deviceName = p.properties.deviceName; driverText = std::string(dp.driverName) + " " + dp.driverInfo; }
  }
  vkGetPhysicalDeviceMemoryProperties(phys, &memProps);
  vkGetPhysicalDeviceQueueFamilyProperties(phys, &n, 0); std::vector<VkQueueFamilyProperties> q(n); vkGetPhysicalDeviceQueueFamilyProperties(phys, &n, q.data());
  family = 0; for (uint32_t i = 0; i < n; i++) if ((q[i].queueFlags & (VK_QUEUE_GRAPHICS_BIT | VK_QUEUE_COMPUTE_BIT)) == (VK_QUEUE_GRAPHICS_BIT | VK_QUEUE_COMPUTE_BIT)) { family = i; break; }
  vkEnumerateDeviceExtensionProperties(phys, 0, &n, 0); std::vector<VkExtensionProperties> have(n); vkEnumerateDeviceExtensionProperties(phys, 0, &n, have.data());
  // the list AMD's own sample turns on (Kits/Cauldron2/framework/render/vk/device_vk.cpp), as far as this card knows it
  static VkPhysicalDeviceCooperativeMatrixFeaturesKHR coop; coop.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_COOPERATIVE_MATRIX_FEATURES_KHR;
  static VkPhysicalDeviceComputeShaderDerivativesFeaturesKHR der; der.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_COMPUTE_SHADER_DERIVATIVES_FEATURES_KHR;
  static VkPhysicalDeviceCoherentMemoryFeaturesAMD coh; coh.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_COHERENT_MEMORY_FEATURES_AMD;
  static VkPhysicalDeviceVulkan11Features f11; f11.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_1_FEATURES;
  static VkPhysicalDeviceVulkan12Features f12; f12.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_2_FEATURES;
  static VkPhysicalDeviceVulkan13Features f13; f13.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_VULKAN_1_3_FEATURES;
  static VkPhysicalDeviceFeatures2 f; f.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_FEATURES_2; f.pNext = &f11; f11.pNext = &f12; f12.pNext = &f13; void** tail = &f13.pNext;
  std::vector<const char*> on; const char* plain[] = { "VK_AMD_buffer_marker", "VK_KHR_dedicated_allocation", "VK_KHR_get_memory_requirements2", "VK_EXT_subgroup_size_control", "VK_KHR_shader_float16_int8", "VK_KHR_synchronization2", "VK_EXT_descriptor_indexing", "VK_KHR_shader_integer_dot_product", "VK_EXT_shader_demote_to_helper_invocation", "VK_KHR_maintenance4" };
  for (size_t i = 0; i < have.size(); i++) {
    const char* e = have[i].extensionName; for (size_t k = 0; k < sizeof plain / sizeof *plain; k++) if (!strcmp(e, plain[k])) on.push_back(plain[k]);
    if (!strcmp(e, VK_KHR_COOPERATIVE_MATRIX_EXTENSION_NAME)) { on.push_back(VK_KHR_COOPERATIVE_MATRIX_EXTENSION_NAME); *tail = &coop; tail = &coop.pNext; }
    if (!strcmp(e, VK_KHR_COMPUTE_SHADER_DERIVATIVES_EXTENSION_NAME)) { on.push_back(VK_KHR_COMPUTE_SHADER_DERIVATIVES_EXTENSION_NAME); *tail = &der; tail = &der.pNext; }
    if (!strcmp(e, VK_AMD_DEVICE_COHERENT_MEMORY_EXTENSION_NAME)) { on.push_back(VK_AMD_DEVICE_COHERENT_MEMORY_EXTENSION_NAME); *tail = &coh; tail = &coh.pNext; }
  }
  vkGetPhysicalDeviceFeatures2(phys, &f); f.features.robustBufferAccess = 0; f12.bufferDeviceAddressCaptureReplay = 0;
  printf("small numbers on the card: 16-bit float %d, 8-bit integer %d, integer dot product %d\n", f12.shaderFloat16, f12.shaderInt8, f13.shaderIntegerDotProduct);
  float one = 1; VkDeviceQueueCreateInfo qi; memset(&qi, 0, sizeof qi); qi.sType = VK_STRUCTURE_TYPE_DEVICE_QUEUE_CREATE_INFO; qi.queueFamilyIndex = family; qi.queueCount = 1; qi.pQueuePriorities = &one;
  VkDeviceCreateInfo d; memset(&d, 0, sizeof d); d.sType = VK_STRUCTURE_TYPE_DEVICE_CREATE_INFO; d.pNext = &f; d.queueCreateInfoCount = 1; d.pQueueCreateInfos = &qi; d.enabledExtensionCount = (uint32_t)on.size(); d.ppEnabledExtensionNames = on.data();
  VK(vkCreateDevice(phys, &d, 0, &dev)); vkGetDeviceQueue(dev, family, 0, &queue);
  VkCommandPoolCreateInfo pi; memset(&pi, 0, sizeof pi); pi.sType = VK_STRUCTURE_TYPE_COMMAND_POOL_CREATE_INFO; pi.queueFamilyIndex = family; pi.flags = VK_COMMAND_POOL_CREATE_RESET_COMMAND_BUFFER_BIT; VK(vkCreateCommandPool(dev, &pi, 0, &pool));
  VkCommandBufferAllocateInfo ci; memset(&ci, 0, sizeof ci); ci.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_ALLOCATE_INFO; ci.commandPool = pool; ci.commandBufferCount = 1; VK(vkAllocateCommandBuffers(dev, &ci, &cmd));
}

int main(int argc, char** argv) {
  uint32_t W = 3440, H = 1440; int runs = 3, count = 240; std::string frames, writeTo, only; setvbuf(stdout, 0, _IONBF, 0);
  for (int i = 1; i + 1 < argc; i += 2) { std::string k = argv[i], v = argv[i + 1];
    if (k == "--out") sscanf(v.c_str(), "%ux%u", &W, &H); else if (k == "--runs") runs = atoi(v.c_str()); else if (k == "--count") count = atoi(v.c_str());
    else if (k == "--frames") frames = v; else if (k == "--write") writeTo = v; else if (k == "--only") only = v; }
  initVulkan();
  HMODULE lib = LoadLibraryA("amd_fidelityfx_loader_vk.dll"); if (!lib) die("AMD's loader file is missing", (int)GetLastError());
  PfnFfxCreateContext create = (PfnFfxCreateContext)(void*)GetProcAddress(lib, "ffxCreateContext"); PfnFfxDestroyContext destroy = (PfnFfxDestroyContext)(void*)GetProcAddress(lib, "ffxDestroyContext");
  PfnFfxQuery query = (PfnFfxQuery)(void*)GetProcAddress(lib, "ffxQuery"); PfnFfxDispatch dispatch = (PfnFfxDispatch)(void*)GetProcAddress(lib, "ffxDispatch");
  if (!create || !destroy || !query || !dispatch) die("AMD's loader file lacks a function", 0);
  VkDeviceContext dc; dc.vkDevice = dev; dc.vkPhysicalDevice = phys; dc.vkDeviceProcAddr = vkGetDeviceProcAddr;
  uint64_t n = 0; ffxQueryDescGetVersions gv; memset(&gv, 0, sizeof gv); gv.header.type = FFX_API_QUERY_DESC_TYPE_GET_VERSIONS; gv.createDescType = FFX_API_CREATE_CONTEXT_DESC_TYPE_UPSCALE; gv.device = &dc; gv.outputCount = &n;
  ffxReturnCode_t rc = query(0, &gv.header); if (rc) die("AMD's file does not list its versions", (int)rc);
  std::vector<uint64_t> ids((size_t)n); std::vector<const char*> names((size_t)n); gv.versionIds = ids.data(); gv.versionNames = names.data(); query(0, &gv.header);
  printf("AMD's file offers on this card:"); for (size_t i = 0; i < n; i++) printf(" %s", names[i]); printf("\n");
  if (n == 0) die("AMD's file offers nothing on this card", 0);

  std::vector<Frame> seq; if (!frames.empty()) { for (int i = 0;; i++) { Frame f; if (!readFrame(frames, i, f)) break; seq.push_back(std::move(f)); } printf("pictures read from the folder: %zu\n", seq.size()); if (seq.empty()) die("no pictures in the folder", 0); }
  struct Mode { const char* name; float ratio; } modes[] = { { "quality 1.5", 1.5f }, { "balanced 1.7", 1.7f }, { "performance 2.0", 2.0f } };
  FILE* table = fopen("RESULT.txt", "a"); SYSTEMTIME st; GetSystemTime(&st);
  if (table) { fprintf(table, "\n%04d-%02d-%02d %02d:%02d UTC, %s, %s, picture %u x %u\nversion | drawn at | mode | run | mean ms | median ms | slowest 1 %% ms | graphics memory MB\n", st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute, deviceName.c_str(), driverText.c_str(), W, H); }
  VkQueryPoolCreateInfo qp; memset(&qp, 0, sizeof qp); qp.sType = VK_STRUCTURE_TYPE_QUERY_POOL_CREATE_INFO; qp.queryType = VK_QUERY_TYPE_TIMESTAMP; qp.queryCount = 2; VkQueryPool stamps; VK(vkCreateQueryPool(dev, &qp, 0, &stamps));

  double worst = 0; bool saw4 = false;
  for (size_t v = 0; v < n; v++) {
    if (!only.empty() && !strstr(names[v], only.c_str())) continue;
    for (int m = 0; m < 3; m++) {
      uint32_t w, h; if (!seq.empty()) { w = seq[0].head.w; h = seq[0].head.h; if (m) break; } else { w = (uint32_t)(W / modes[m].ratio); h = (uint32_t)(H / modes[m].ratio); }
      ffxCreateContextDescUpscale cu; memset(&cu, 0, sizeof cu); cu.header.type = FFX_API_CREATE_CONTEXT_DESC_TYPE_UPSCALE; cu.maxRenderSize.width = w; cu.maxRenderSize.height = h; cu.maxUpscaleSize.width = W; cu.maxUpscaleSize.height = H; cu.fpMessage = ffxSays;
      cu.flags = FFX_UPSCALE_ENABLE_HIGH_DYNAMIC_RANGE | FFX_UPSCALE_ENABLE_DEPTH_INVERTED | FFX_UPSCALE_ENABLE_DEPTH_INFINITE | FFX_UPSCALE_ENABLE_AUTO_EXPOSURE;
      ffxCreateBackendVKDesc be; memset(&be, 0, sizeof be); be.header.type = FFX_API_CREATE_CONTEXT_DESC_TYPE_BACKEND_VK; be.deviceContext = dc;
      ffxCreateContextDescUpscaleVersion cv; memset(&cv, 0, sizeof cv); cv.header.type = FFX_API_CREATE_CONTEXT_DESC_TYPE_UPSCALE_VERSION; cv.version = FFX_UPSCALER_VERSION;
      ffxOverrideVersion ov; memset(&ov, 0, sizeof ov); ov.header.type = FFX_API_DESC_TYPE_OVERRIDE_VERSION; ov.versionId = ids[v];
      cu.header.pNext = &be.header; be.header.pNext = &cv.header; cv.header.pNext = &ov.header;
      ffxContext ctx = 0; LARGE_INTEGER t0, t1, tf; QueryPerformanceFrequency(&tf); QueryPerformanceCounter(&t0);
      rc = create(&ctx, &cu.header, 0); QueryPerformanceCounter(&t1); double madeMs = (t1.QuadPart - t0.QuadPart) * 1000.0 / tf.QuadPart;
      if (rc) { printf("%s %s: cannot be started here (code %u)\n", names[v], modes[m].name, rc); if (table) fprintf(table, "%s | %ux%u | cannot be started here, code %u\n", names[v], w, h, rc); continue; }
      FfxApiEffectMemoryUsage mu; memset(&mu, 0, sizeof mu); ffxQueryDescUpscaleGetGPUMemoryUsage gm; memset(&gm, 0, sizeof gm); gm.header.type = FFX_API_QUERY_DESC_TYPE_UPSCALE_GPU_MEMORY_USAGE; gm.gpuMemoryUsageUpscaler = &mu; query(&ctx, &gm.header);
      printf("%s, drawn at %ux%u, shown at %ux%u: started in %.0f ms, %.0f MB of graphics memory\n", names[v], w, h, W, H, madeMs, mu.totalUsageInBytes / 1048576.0);

      VkImageUsageFlags in = VK_IMAGE_USAGE_SAMPLED_BIT | VK_IMAGE_USAGE_TRANSFER_DST_BIT | VK_IMAGE_USAGE_TRANSFER_SRC_BIT;
      Img col = makeImage(w, h, VK_FORMAT_R16G16B16A16_SFLOAT, in), dep = makeImage(w, h, VK_FORMAT_R32_SFLOAT, in), mot = makeImage(w, h, VK_FORMAT_R16G16_SFLOAT, in), out = makeImage(W, H, VK_FORMAT_R16G16B16A16_SFLOAT, in | VK_IMAGE_USAGE_STORAGE_BIT);
      Buf bc = makeBuffer((VkDeviceSize)w * h * 8, VK_BUFFER_USAGE_TRANSFER_SRC_BIT, false), bd = makeBuffer((VkDeviceSize)w * h * 4, VK_BUFFER_USAGE_TRANSFER_SRC_BIT, false), bm = makeBuffer((VkDeviceSize)w * h * 4, VK_BUFFER_USAGE_TRANSFER_SRC_BIT, false);
      // a short loop of pictures is made once and then shown again and again; the first pass is not counted
      int loop = seq.empty() ? 8 : (int)seq.size(); std::vector<Frame> made; if (seq.empty()) { made.resize(loop); for (int i = 0; i < loop; i++) pattern(made[i], w, h, i); }
      const std::vector<Frame>& src = seq.empty() ? made : seq;
      for (int r = 0; r < runs; r++) {
        std::vector<double> t; for (int i = 0; i < count + loop; i++) {
          const Frame& f = src[i % loop]; memcpy(bc.map, f.colour.data(), (size_t)w * h * 8); memcpy(bd.map, f.depth.data(), (size_t)w * h * 4); memcpy(bm.map, f.motion.data(), (size_t)w * h * 4);
          begin(); upload(col, bc); upload(dep, bd); upload(mot, bm); to(out, VK_IMAGE_LAYOUT_GENERAL); vkCmdResetQueryPool(cmd, stamps, 0, 2); vkCmdWriteTimestamp(cmd, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, stamps, 0);
          ffxDispatchDescUpscale d; memset(&d, 0, sizeof d); d.header.type = FFX_API_DISPATCH_DESC_TYPE_UPSCALE; d.commandList = cmd;
          d.color = ffxApiGetResourceVK((void*)col.image, ffxApiGetImageResourceDescriptionVK(col.image, col.info, 0), FFX_API_RESOURCE_STATE_COMPUTE_READ);
          d.depth = ffxApiGetResourceVK((void*)dep.image, ffxApiGetImageResourceDescriptionVK(dep.image, dep.info, 0), FFX_API_RESOURCE_STATE_COMPUTE_READ);
          d.motionVectors = ffxApiGetResourceVK((void*)mot.image, ffxApiGetImageResourceDescriptionVK(mot.image, mot.info, 0), FFX_API_RESOURCE_STATE_COMPUTE_READ);
          d.output = ffxApiGetResourceVK((void*)out.image, ffxApiGetImageResourceDescriptionVK(out.image, out.info, 0), FFX_API_RESOURCE_STATE_UNORDERED_ACCESS);
          d.jitterOffset.x = f.head.jx; d.jitterOffset.y = f.head.jy; d.motionVectorScale.x = (float)w; d.motionVectorScale.y = (float)h; d.renderSize.width = w; d.renderSize.height = h; d.upscaleSize.width = W; d.upscaleSize.height = H;
          d.frameTimeDelta = f.head.ms; d.preExposure = 1; d.reset = (i % loop) == 0; d.cameraNear = f.head.camNear; d.cameraFar = f.head.camFar; d.cameraFovAngleVertical = f.head.fovY; d.viewSpaceToMetersFactor = 1;
          rc = dispatch(&ctx, &d.header); if (rc) { printf("  the enlarger refused a picture (code %u)\n", rc); break; }
          vkCmdWriteTimestamp(cmd, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, stamps, 1); submit();
          uint64_t q[2] = { 0, 0 }; vkGetQueryPoolResults(dev, stamps, 0, 2, sizeof q, q, 8, VK_QUERY_RESULT_64_BIT | VK_QUERY_RESULT_WAIT_BIT); if (i >= loop) t.push_back((q[1] - q[0]) * (double)tsPeriod / 1e6);
        }
        if (t.empty()) break; double sum = 0; for (size_t i = 0; i < t.size(); i++) sum += t[i]; std::sort(t.begin(), t.end()); double mean = sum / t.size(), med = t[t.size() / 2], slow = t[(size_t)(t.size() * 0.99)];
        printf("  run %d: mean %.2f ms, median %.2f ms, slowest one in a hundred %.2f ms\n", r + 1, mean, med, slow);
        if (table) fprintf(table, "%s | %ux%u | %s | %d | %.2f | %.2f | %.2f | %.0f\n", names[v], w, h, seq.empty() ? modes[m].name : "our pictures", r + 1, mean, med, slow, mu.totalUsageInBytes / 1048576.0);
        if (names[v][0] == '4') { saw4 = true; if (m == 2 || !seq.empty()) worst = std::max(worst, med); }
      }
      if (!writeTo.empty()) { // the last picture of the loop, and the same picture merely stretched, side by side on disk
        CreateDirectoryA(writeTo.c_str(), 0); Buf back = makeBuffer((VkDeviceSize)W * H * 8, VK_BUFFER_USAGE_TRANSFER_DST_BIT, true); VkBufferImageCopy c; memset(&c, 0, sizeof c); c.imageSubresource.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT; c.imageSubresource.layerCount = 1; c.imageExtent = out.info.extent;
        begin(); to(out, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL); vkCmdCopyImageToBuffer(cmd, out.image, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, back.buffer, 1, &c); submit(); std::string base = writeTo + "\\" + names[v] + "_from_" + std::to_string(w) + "x" + std::to_string(h) + ".bmp"; writeBmp(base, (uint16_t*)back.map, W, H);
        VkImageBlit b; memset(&b, 0, sizeof b); b.srcSubresource.aspectMask = b.dstSubresource.aspectMask = VK_IMAGE_ASPECT_COLOR_BIT; b.srcSubresource.layerCount = b.dstSubresource.layerCount = 1; b.srcOffsets[1].x = (int)w; b.srcOffsets[1].y = (int)h; b.srcOffsets[1].z = 1; b.dstOffsets[1].x = (int)W; b.dstOffsets[1].y = (int)H; b.dstOffsets[1].z = 1;
        begin(); to(col, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL); to(out, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL); vkCmdBlitImage(cmd, col.image, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, out.image, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, 1, &b, VK_FILTER_LINEAR); to(out, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL); vkCmdCopyImageToBuffer(cmd, out.image, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, back.buffer, 1, &c); submit();
        writeBmp(writeTo + "\\stretched_from_" + std::to_string(w) + "x" + std::to_string(h) + ".bmp", (uint16_t*)back.map, W, H); freeBuffer(back);
      }
      vkDeviceWaitIdle(dev); destroy(&ctx, 0); freeImage(col); freeImage(dep); freeImage(mot); freeImage(out); freeBuffer(bc); freeBuffer(bd); freeBuffer(bm);
    }
  }
  const char* verdict = !saw4 ? "FSR 4 did not run on this card." : worst <= 4.5 ? "PASS: FSR 4 costs 4.5 ms or less." : worst <= 6 ? "BETWEEN: FSR 4 costs 4.5 to 6 ms." : "FAIL: FSR 4 costs more than 6 ms.";
  printf("%s\n", verdict); if (table) { fprintf(table, "%s\n", verdict); fclose(table); }
  return 0;
}
