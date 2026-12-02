---
layout: default
title: installation
permalink: /installation/
---

# Installing Geant4 with g4install

[g4install](https://github.com/gemc/g4install) provides source builds, Docker images, and relocatable binary
archives of Geant4, together with matched CLHEP and Xerces-C dependencies.

**Supported platforms:** {{ site.supported_platforms }}.
Linux images and archives support `amd64` and `arm64`, except Arch Linux, which supports `amd64` only.
Native macOS installations support Apple Silicon.

If Geant4 is already available on your JLab CUE machine (ifarm) or through CVMFS, follow the
[Use Geant4]({{ '/use/' | relative_url }}) page to load it.

## Table of contents

- [Why g4install?](#why-g4install)
- [Installation](#installation)
  - [Option 1: Build from scratch](#option-1-build-from-scratch)
  - [Option 2: Docker](#option-2-docker)
  - [Option 3: Binary installation](#option-3-binary-installation)
- [Open a new terminal](#open-a-new-terminal)
  - [Source installation](#source-terminal)
  - [Docker](#docker-terminal)
  - [Binary installation](#binary-terminal)
- [Compile and run an example](#compile-and-run-an-example)
- [Switching Geant4 versions](#switching-geant4-versions)
- [Troubleshooting](#troubleshooting)
- [Traditional Geant4 installation](#traditional-geant4-installation)
- [Questions or feedback](#questions-or-feedback)

## Why g4install?

- **Multiple Geant4 versions.** Source installations use versioned
  [Environment Modules](https://modules.readthedocs.io), so you can switch between versions without editing
  global system paths.
- **Matched dependencies.** The source installer builds CLHEP and Xerces-C and downloads the physics datasets.
- **One workflow across platforms.** Use the same module layout on Linux and macOS (Apple Silicon).
- **Ready-to-use environments.** Docker images include Geant4 and ROOT; binary archives provide a local
  installation without compiling Geant4.

## Installation

Choose one route, complete its steps, then continue to
[compile and run an example](#compile-and-run-an-example).
The commands below use Geant4 **{{ site.g4_version }}**.

| Route | Choose it when | Requirements |
| --- | --- | --- |
| Build from scratch | You need a local build or a custom Geant4 fork. | Compiler, build tools, headers |
| Docker | You want a ready-to-use environment with Geant4 and ROOT. | Docker and space for the image |
| Binary installation | You want local Geant4 without rebuilding it. | Matching OS/CPU and runtime libraries |

<a id="option-1-build-from-scratch"></a>

<details markdown="1">
<summary><strong>Option 1: Build from scratch</strong></summary>

### Step 1. Install the prerequisites

Install the packages for your OS from the g4install README's
[source-build prerequisites][source-prerequisites]. These include a C++ compiler, CMake, Git, Z shell,
Environment Modules, Qt 6, and the X11/OpenGL, expat, and zlib development headers.
Start a new login shell after installing them so that the `module` command is initialized.

On macOS, the prerequisites include the Xcode Command Line Tools, Homebrew packages, and XQuartz.
For Z shell, initialize Homebrew's Environment Modules package before continuing:

```shell
export MODULESHOME="$(brew --prefix modules)"
source "$MODULESHOME/init/zsh"
```

For Bash, use `init/bash` instead of `init/zsh`.

### Step 2. Clone and register the modulefiles

The commands below use `$HOME/g4install`; choose another absolute path if preferred.

```shell
git clone https://github.com/gemc/g4install.git "$HOME/g4install"
module use "$HOME/g4install/modules"
module avail geant4
```

Add the `module use` line to `.zshrc` or `.bashrc`, after any module initialization, to register the
modulefiles in future terminals. This lists module definitions; Geant4 still needs to be installed below.

### Step 3. Build Geant4

```shell
module load sim_system
install_geant4 {{ site.g4_version }}
```

The installer builds the matched CLHEP and Xerces-C dependencies, downloads the datasets, and installs under
`$HOME/g4install/<platform>/`. Allow time for compilation and several gigabytes of disk space.
For a custom Geant4 repository, see the g4install README's [custom-build instructions][custom-build].

### Step 4. Load and verify the installation

```shell
module load geant4/{{ site.g4_version }}
geant4-config --version
command -v geant4-config
```

</details>

<a id="option-2-docker"></a>

<details markdown="1">
<summary><strong>Option 2: Docker</strong></summary>

### Step 1. Install and start Docker

Install [Docker Desktop](https://docs.docker.com/desktop/) or, on Linux,
[Docker Engine](https://docs.docker.com/engine/install/), and start Docker.
The images supply Geant4, ROOT, dependencies, and build tools; you do not need a separate host Geant4 install.
See the [image list]({{ '/use/' | relative_url }}#use-a-docker-container) for the configured image tags.
AlmaLinux 10 supports batch mode only; the other listed images also provide a VNC/noVNC desktop.

### Step 2. Create a persistent work directory

```shell
mkdir -p "$HOME/mywork"
```

The commands below mount `~/mywork` at `/work` and start there. Keep source code, builds, and output under
`/work` so they remain on your host after the container exits. With `--rm`, other changes inside the
container are discarded when it stops.

### Step 3. Start a container

For a terminal, run this command on your host:

```shell
docker run --rm -it \
  -v "$HOME/mywork:/work" -w /work \
  {{ site.container_registry }}:{{ site.g4_version }}-ubuntu-26.04 bash -li
```

The login shell initializes the Geant4 environment. Run `geant4-config --version` inside the container
to verify it. Docker downloads the image automatically on first use.

For visualization, run this command on your host instead, then open [localhost:6080](http://localhost:6080)
and open a terminal inside the desktop:

```shell
docker run --rm -it \
  -v "$HOME/mywork:/work" -w /work \
  -p 127.0.0.1:6080:6080 -p 127.0.0.1:5900:5900 \
  -e X11VNC_PASSWORD=change-me \
  -e VNC_BIND=0.0.0.0 \
  -e GEOMETRY=1920x1200 \
  {{ site.container_registry }}:{{ site.g4_version }}-ubuntu-26.04
```

Replace `change-me` with your preferred VNC password. These port mappings make the desktop available
on your host's loopback interface.

</details>

<a id="option-3-binary-installation"></a>

<details markdown="1">
<summary><strong>Option 3: Binary installation</strong></summary>

### Step 1. Install runtime dependencies

Install the packages for your OS from the g4install README's
[binary-installation prerequisites][binary-prerequisites]. Use its runtime packages to run applications;
also install its compiler, CMake, Make, and development headers to compile examples.
On macOS, install Qt and XQuartz, plus the Xcode Command Line Tools and CMake for compilation.
CLHEP and Xerces-C are bundled in the archive. Environment Modules is not required.

### Step 2. Download the matching archive

Open the assets on the rolling [development release][dev-release] and choose an archive matching your
Geant4 version, OS release, and CPU architecture. Linux archives are distribution-specific; the macOS
archive targets macOS 26 on Apple Silicon and includes the CI compiler version in its filename.

Check your CPU with `uname -m`: `x86_64` corresponds to `amd64`, while `aarch64` and `arm64` correspond to
`arm64`. Arch Linux archives are available for `amd64` only.

For example, on Ubuntu 26.04 with an `amd64` CPU:

```shell
archive="geant4-{{ site.g4_version }}-ubuntu-26.04-amd64.tar.gz"
curl -fL -o "$archive" "https://github.com/gemc/g4install/releases/download/dev/$archive"
```

On another platform, replace `archive` with the exact filename from the release assets before running
`curl`. The development release is rolling; check its assets for available versions.

### Step 3. Extract, install the datasets, and activate

Use an empty installation directory. The following commands assume the archive is in your current directory:

```shell
mkdir -p "$HOME/geant4-{{ site.g4_version }}"
tar -xzf "$archive" -C "$HOME/geant4-{{ site.g4_version }}" --strip-components=1
cd "$HOME/geant4-{{ site.g4_version }}"
./install_geant4_data.sh
source ./geant4.env
geant4-config --version
```

Dataset installation downloads several gigabytes and is needed only once for this installation.
If you choose a different directory, use it in the new-terminal instructions below as well.

</details>

## Open a new terminal

Follow the instructions for the route you chose to restore the Geant4 environment in each new terminal.

<a id="source-terminal"></a>

<details markdown="1">
<summary><strong>Source installation</strong></summary>

Initialize Environment Modules first if your shell does not already do so. On macOS with Z shell:

```shell
export MODULESHOME="$(brew --prefix modules)"
source "$MODULESHOME/init/zsh"
```

Use `init/bash` for Bash. Then register the modulefiles and load your chosen version:

```shell
module use "$HOME/g4install/modules"
module load geant4/{{ site.g4_version }}
geant4-config --version
```

Keep module initialization before `module use` in your shell configuration.

</details>

<a id="docker-terminal"></a>

<details markdown="1">
<summary><strong>Docker</strong></summary>

Run the container command again on your host, using the same work-directory mount:

```shell
docker run --rm -it \
  -v "$HOME/mywork:/work" -w /work \
  {{ site.container_registry }}:{{ site.g4_version }}-ubuntu-26.04 bash -li
```

Your saved files reappear under `/work`. For visualization, use the desktop command in
[Option 2](#option-2-docker), then open a terminal inside that desktop.

</details>

<a id="binary-terminal"></a>

<details markdown="1">
<summary><strong>Binary installation</strong></summary>

Source the environment file from your extracted installation:

```shell
source "$HOME/geant4-{{ site.g4_version }}/geant4.env"
geant4-config --version
```

The datasets remain installed; you do not need to download them again.

</details>

## Compile and run an example

Once the environment is active, follow [Compile the Geant4 examples]({{ '/examples/' | relative_url }})
to build B5 and run it in batch or graphical mode. For Docker, run those commands inside the container
and keep the build under `/work`.

## Switching Geant4 versions

For source installations, install another version with the same installer, then switch between the
installed modules using explicit old and new names:

```shell
module load sim_system
install_geant4 {{ site.g4_previous }}
module load geant4/{{ site.g4_previous }}
module switch geant4/{{ site.g4_previous }} geant4/{{ site.g4_version }}
```

Run `module avail geant4` to list module definitions and `module list` to see the loaded modules.
For Docker, select the desired version's image tag. For binary installations, extract each version into
its own directory and source the selected environment in a fresh terminal.

## Troubleshooting

- **`module: command not found`:** Start a new login shell after installing Environment Modules. If needed,
  initialize the package using the path supplied by your distribution or the Homebrew commands above.
- **No Geant4 modules listed:** Run `module use "$HOME/g4install/modules"`; register the `modules` directory,
  rather than the repository root.
- **Wrong version active:** Check `module list`, `command -v geant4-config`, and `geant4-config --version`.
  For a source installation, use `module switch` with the old and new version names.
- **Binary installation reports missing libraries:** Recheck the OS release, CPU architecture, and runtime
  packages against the [binary prerequisites][binary-prerequisites].
- **Docker has no graphical interface:** Use the noVNC desktop command and an image with visualization support.
  AlmaLinux 10 is headless.

## Traditional Geant4 installation

To build Geant4 directly with CMake, follow the official
[Geant4 Installation Guide](https://geant4-userdoc.web.cern.ch/UsersGuides/InstallationGuide/html/index.html).

## Questions or feedback

Contact [ungaro](mailto:ungaro@jlab.org) with questions or suggestions about these instructions.
For general Geant4 issues, use the [Geant4 Forum](https://geant4-forum.web.cern.ch/).

[source-prerequisites]: https://github.com/gemc/g4install#step-1-source-build-prerequisites
[binary-prerequisites]: https://github.com/gemc/g4install#step-1-binary-installation-prerequisites
[custom-build]: https://github.com/gemc/g4install#optional-install-from-a-custom-geant4-repository
[dev-release]: https://github.com/gemc/g4install/releases/tag/dev

<script src="{{ '/assets/copyCode.js' | relative_url }}"></script>
