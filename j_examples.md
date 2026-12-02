---
layout: default
title: examples 
permalink: /examples/
---



# How to compile the Geant4 examples

---

<br/>

Load the Geant4 environment using the [installation]({{ '/installation/' | relative_url }}#open-a-new-terminal)
or [use]({{ '/use/' | relative_url }}) instructions first. For Docker, run the commands below inside the
container, under `/work`, so the build and output remain in your mounted host directory.

The following commands compile the bundled `basic/B5` example in a separate build directory.
Other examples are available under `$G4INSTALL/share/Geant4/examples/`.
Replace `4` with the number of compilation jobs appropriate for your machine.


```shell
cmake -S "$G4INSTALL/share/Geant4/examples/basic/B5" -B build_B5 \
  -DCMAKE_PREFIX_PATH="$G4INSTALL;$CLHEP_BASE_DIR;$XERCESCROOT"
cmake --build build_B5 --parallel 4
```

<div class="info">
    To modify the example, copy its source directory into your workspace and use that path after
    <code>cmake -S</code> instead of the installed example path.
</div>

Run B5 from its build directory so it can find the macros copied there by CMake:

```shell
cd build_B5
./exampleB5 run1.mac
```

For interactive visualization, run `./exampleB5` without a macro argument, then enter `/run/beamOn 3`
in the Geant4 command prompt. This requires a graphical session. On macOS, start XQuartz for X11 viewers;
with Docker, use the noVNC desktop. The AlmaLinux 10 image supports batch mode only.

<br/>

More details are available in the
[Geant4 Examples Doxygen Page](https://geant4-userdoc.web.cern.ch/Doxygen/examples_doc/html/index.html).

<script src="/g4home/assets/copyCode.js"></script>
