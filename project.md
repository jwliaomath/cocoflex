# CoCoFlex

## Steering a pretrained structure generator with cryo-EM particle images to model continuous conformational variation

[Junwen Liao](https://jwliaomath.github.io/), [Mingxu Hu](https://smart.org.cn/en/faculty/humingxu), and [Chenglong Bao](https://matbc.github.io/)

[Preprint](https://langtaosha.org.cn/lts/en/preprint/view/403) · [Zenodo data](https://doi.org/10.5281/zenodo.24097400) · [Use CoCoFlex in CoCo](https://www.cocoproject.org.cn/#cocofold-cocoflex)

## Overview

CoCoFlex models continuous conformational variation from cryo-EM particle images as an ensemble of atomic structures. It learns a latent coordinate for each particle and a shared modulator to steer the frozen Protenix-mini structure generator.

In **CoCo**, a CoCoFlex job starts from a CoCoFold refinement and uses the same particles and poses.

![Workflow from a canonical structural representation to a particle-conditioned atomic ensemble](assets/workflow.webp)

CoCoFold2 first refines a shared structural representation. CoCoFlex then learns how each particle conditions the frozen generator. Figure 1 from the preprint.

## Conformational motion

### CAHRA Challenge 2

[![CAHRA domain opening and closing](assets/cahra.webp)](assets/cahra.mp4)

The gray reference and colored CoCoFlex structures open and close, paired by domain opening angle. [Open MP4](assets/cahra.mp4)

### HER2–Fab complex

[![Fab motions in the HER2 complex](assets/her2.webp)](assets/her2.mp4)

PC1 and PC3 show trastuzumab Fab swing and elbow bending. PC4 highlights motion of the pertuzumab Fab. [Open MP4](assets/her2.mp4)

## Citation

```bibtex
@misc{liao2026cocoflex,
  author       = {Liao, Junwen and Hu, Mingxu and Bao, Chenglong},
  title        = {{CoCoFlex}: steering a pretrained structure generator
                  with {cryo-EM} particle images to model continuous
                  conformational variation},
  year         = {2026},
  howpublished = {LangTaoSha Preprint Server},
  doi          = {10.65215/LTSpreprints.2026.11.26.000403},
  url          = {https://doi.org/10.65215/LTSpreprints.2026.11.26.000403}
}
```

[Download BibTeX](assets/cocoflex.bib)

## License

The website source (HTML, CSS and JavaScript) is licensed under [GNU GPL v3.0](LICENSE) (GPL-3.0-only).

The workflow figure is reproduced from the preprint under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). The CAHRA and HER2 clips are Supplementary Videos 1 and 3 of the [preprint](https://langtaosha.org.cn/lts/en/preprint/view/403). See the [Zenodo record](https://doi.org/10.5281/zenodo.24097400) for the dataset license.
