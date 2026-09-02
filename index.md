---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: home

tutorial: "<a href=\"https://www.jlab.org/conference/Geant4school2026\"><img class=\"home-tile\" src=\"assets/images/tutorial.png\" alt=\"Geant4 Tutorials\"/></a><br/>
<a href=\"/g4home/tutorials\">Geant4 Tutorials</a><br/>  "

use: "<a href=\"/g4home/use\"><img class=\"home-tile\" src=\"assets/images/ifarm.png\" alt=\"Use Geant4\"/></a><br/>
<a href=\"/g4home/use\">Use Geant4</a><br/>  "

# The showcase and validation tiles are removed while those pages are empty.
# Their pages are kept but disabled via `published: false`; restore the tiles
# and the second table row below when the pages have content.


---

# Geant4 at Jefferson Lab

---

**Registration is now open for the [Geant4 Tutorial Course](https://www.jlab.org/conference/Geant4school2026) 
at Jefferson Lab, 7–11 December 2026.** 
See the [agenda on Indico](https://indico.jlab.org/event/1087/) and 
[register here](https://misportal.jlab.org/Ul/conferences/generic_conference/registration.cfm?conference_id=Geant4_School26).

<br/>


[Geant4](https://geant4.web.cern.ch) is a Toolkit for the simulation of the passage of particles through matter. 
Its areas of application include high energy, nuclear and accelerator physics, 
as well as studies in medical and space science. 

At Jefferson Lab we use Geant4 for the simulation of our experimental setups, in order to:

- Optimize the design of detectors
- Minimize the background / signal ratio
- Understand and account for the detector responses
- Develop and test the reconstruction algorithms
- Calculate radiation doses on the detector and its electronics

<br/>


<table class="alternate" style="text-align:center;">
<tr>
<td>  {{ page.tutorial }}  </td>
<td>  {{ page.use }}  </td>
</tr>
</table>



<br/>



---

<br/>

### Jefferson Lab Support:

- Latest version of Geant4: <b><i>{{ site.g4_version }}</i></b>
- Geant4 Versions Supported: <b><i>{{ site.g4_version }} - {{ site.g4_previous }}</i></b>
- Platforms: {{ site.supported_platforms }}
- Architectures: **amd64, arm64** (archlinux: only amd64)

<br/>

---

<br/><br/>