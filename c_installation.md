---
layout: default
title: installation 
permalink: /installation/
---



# Installing Geant4 with g4install

---

<br/>

[g4install](https://github.com/gemc/g4install) builds and manages Geant4 with versioned
[Environment Modules](https://modules.readthedocs.io). One command installs a complete Geant4 — together with
its matched CLHEP and Xerces-C dependencies and the physics datasets — and registers it as a module you load on
demand. It targets the same platforms supported at Jefferson Lab: {{ site.supported_platforms }}.

<div class="info">
	If Geant4 is already installed for you on the JLab CUE machines (ifarm) or through CVMFS, you do not need to
	build anything — see the <a href="/g4home/use/">Use Geant4</a> page instead.
</div>

<br/>

---

<br/>

# Why g4install?

- **Multiple Geant4 versions at the same time.** Every version installs into its own directory and is exposed
  as a module, so you can keep, for example, {{ site.g4_version }} and {{ site.g4_previous }} side by side and
  switch between them with a single command — no changes to your global system paths.
- **Dependencies handled for you.** The installer builds the matching CLHEP and Xerces-C and downloads the
  Geant4 datasets automatically.
- **One layout everywhere.** The same module workflow works on Linux and macOS (Apple Silicon).
- **Ready-made containers and tarballs.** Skip the build entirely with the pre-built
  [container images](/g4home/use/) (`amd64` and `arm64`) or the relocatable binary tarballs.

<br/>

---

<br/>

# Install from source

Building requires a C++ compiler, CMake, Git, Z shell, Environment Modules, Qt 6, and the X11/OpenGL, expat and
zlib development headers. The exact package-manager command for each supported OS is in the
[prerequisites appendix](https://github.com/gemc/g4install#appendix-prerequisites) of the g4install README.

### 1. Install the prerequisites and clone the repository

Install the packages for your OS, then clone the repository and register its modulefiles. Here we install into
`$HOME/g4install`; choose any absolute path you prefer.

```shell

git clone https://github.com/gemc/g4install.git "$HOME/g4install"
module use "$HOME/g4install/modules"
module avail geant4

```

<div class="info">
	Add the <code>module use "$HOME/g4install/modules"</code> line to your <code>.zshrc</code> or
	<code>.bashrc</code> so the modules are available in every new shell.
</div>

<br/>

### 2. Build Geant4 {{ site.g4_version }}

```shell

module load sim_system
install_geant4 {{ site.g4_version }}

```

The build takes a while and needs several gigabytes of disk space. When it finishes, load the module and
verify it:

```shell

module load geant4/{{ site.g4_version }}
geant4-config --version

```

<br/>

---

<br/>

# Multiple versions side by side

Installed versions live in separate directories and never interfere with each other. Install another version
the same way, then switch by naming the old and new modules explicitly:

```shell

install_geant4 {{ site.g4_previous }}
module load geant4/{{ site.g4_previous }}

# switch the active version in place
module switch geant4/{{ site.g4_previous }} geant4/{{ site.g4_version }}

```

Run `module avail geant4` to list every installed version.

<br/>

---

<br/>

# Skip the build: containers and tarballs

If you do not need to compile Geant4 yourself, two faster options are available:

- **Container images** with Geant4 and ROOT for `amd64` and `arm64`, in batch and (on most images) VNC/noVNC
  graphical mode. See the [Use Geant4](/g4home/use/) page for the image list and run commands.
- **Relocatable binary tarballs** for Linux and Apple Silicon, published on the g4install
  [development release](https://github.com/gemc/g4install/releases/tag/dev). Extract, run the bundled dataset
  installer, and source the generated environment file.

<br/>

---

<br/>

# Traditional Geant4 installation

To build Geant4 by hand with CMake, without the module layout, follow the official
[Geant4 Installation Guide](https://geant4-userdoc.web.cern.ch/UsersGuides/InstallationGuide/html/index.html).

<br/>

---

<br/>

### Questions or Feedback?

If you have any questions or suggestions, please contact me at [ungaro](mailto: ungaro@jlab.org). 
For general Geant4 issues, please use the [Geant4 Forum](https://geant4-forum.web.cern.ch/).

<script src="/g4home/assets/copyCode.js"></script>
