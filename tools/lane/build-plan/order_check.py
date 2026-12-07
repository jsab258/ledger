#!/usr/bin/env python3
"""The method's documents name this path (BUILD-METHOD 4.1 to 4.3, STAGE-1-PROMPT); the tool lives at
tools/lane/build/order_check.py with the other build tools (phase 0, P8). This runs it with the same arguments."""
import os, runpy, sys
sys.argv[0] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "build", "order_check.py")
runpy.run_path(sys.argv[0], run_name="__main__")
