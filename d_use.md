---
layout: default
title: use 
permalink: /use/
---

{%- comment -%} Container names are built from the single source in _config.yml {%- endcomment -%}
{%- assign registry = site.container_registry -%}
{%- assign example_container = registry | append: ":" | append: site.g4_version | append: "-ubuntu-26.04" -%}

# How to use Geant4 on the JLab CUE machines (ifarm)

---

<br/>

A full installation of Geant4, including Qt 6, CLHEP, and Xerces-C, is available on the JLab CUE machines.

To load the latest version of Geant4 (currently **{{ site.g4_version }}**), use the following commands:

```shell

module use /scigroup/cvmfs/geant4/g4install/modules 
module load geant4

```

<div class="info">
	We recommend to specify the Geant4 version if you want to add the commands above to your shell login file,
    for example module load geant4/{{ site.g4_version }}. This way you ensure that your project will work even 
	if the default version changes.
</div>

<br/>

Run `module avail geant4` to show the available versions. To switch installed versions, use
`module switch geant4/<old-version> geant4/<new-version>`.


![ifarm](../assets/gifs/ifarm.gif)

<br/>

---

<br/>



# How to use Geant4 on your local machine using CVMFS

If you have access to a CVMFS client and your OS platform is supported, you can load 
Geant4 with the following commands:

```shell

module use /cvmfs/oasis.opensciencegrid.org/jlab/geant4/g4install/modules 
module avail geant4
module load geant4

```

Use `module switch geant4/<version>` to change Geant4 version.

### Supported Platforms:  {{ site.supported_platforms }}

<br/>

---

<br/>

# Use a Docker Container


The [available docker containers](https://github.com/gemc/g4install/pkgs/container/g4install) are listed below. 

{% for distro in site.containers %}
- `{{ registry }}:{{ site.g4_version }}-{{ distro }}`
{%- endfor %}

Mount a host work directory to save your files between Docker sessions. The examples below use Ubuntu 26.04;
AlmaLinux 10 supports batch mode only. For setup and persistent work-directory instructions, see
[Docker installation]({{ '/installation/' | relative_url }}#option-2-docker).

Create the host directory before starting Docker:

```shell
mkdir -p "$HOME/mywork"
```

<br/>


---

<br/>

### Batch mode:

```

docker run --rm -it \
  -v "$HOME/mywork:/work" -w /work {{ example_container }} bash -li

```
<br/>


---

<br/>


### Graphical mode with VNC/noVNC:

Set these convenience environment variables first:

```

VPORTS=(-p 127.0.0.1:6080:6080 -p 127.0.0.1:5900:5900)
VNC_PASS=(-e X11VNC_PASSWORD=change-me)
VNC_BIND=(-e VNC_BIND=0.0.0.0)
GEO_FLAGS=(-e GEOMETRY=1920x1200)

```

Then run docker: 

```

docker run --rm -it -v "$HOME/mywork:/work" -w /work \
  "${VPORTS[@]}" "${VNC_BIND[@]}" "${VNC_PASS[@]}" "${GEO_FLAGS[@]}" {{ example_container }}

```

Replace `change-me` with your preferred VNC password. After starting the container, open
[localhost:6080](http://localhost:6080) and use a terminal inside the desktop.

<br/>

To use another Geant4 version, replace `{{ site.g4_version }}` in the image tag with an available version.

---

<br/>


### Questions or Feedback?

If you have any questions or suggestions, please contact me at [ungaro](mailto: ungaro@jlab.org). 
For general Geant4 issues, please use the [Geant4 Forum](https://geant4-forum.web.cern.ch/).

<script src="/g4home/assets/copyCode.js"></script>
