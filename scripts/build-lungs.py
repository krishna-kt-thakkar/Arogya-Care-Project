# Builds public/models/anatomical-lungs.glb from HuBMAP HRA v1.3 VH_M_Lung + VH_M_Blood_Vasculature (CC BY 4.0).
# Usage: python3 scripts/build-lungs.py VH_M_Lung.glb VH_M_Blood_Vasculature.glb
import sys, re, numpy as np, trimesh, fast_simplification

def parts(path, pattern):
    scene = trimesh.load(path)
    for node in scene.graph.nodes_geometry:
        if re.search(pattern, node, re.I):
            tf, name = scene.graph[node]
            m = scene.geometry[name].copy(); m.apply_transform(tf); yield m

out = trimesh.Scene()
def add(name, pattern, rgb, budget, path=1, mottle=0):
    m = trimesh.util.concatenate(list(parts(sys.argv[path], pattern))); m.merge_vertices()
    if len(m.faces) > budget:
        v, f = fast_simplification.simplify(m.vertices, m.faces, 1 - budget / len(m.faces)); m = trimesh.Trimesh(v, f)
    p = m.vertices * 420
    n = np.sin(p[:, 0] + 2 * np.sin(p[:, 1] * .7)) * np.sin(p[:, 2] * 1.3 + np.sin(p[:, 0] * .5))
    col = np.clip(np.array(rgb) * (1 + mottle * n[:, None]), 0, 1)
    m.visual = trimesh.visual.ColorVisuals(m, vertex_colors=(np.c_[col, np.ones(len(col))] * 255).astype(np.uint8))
    _ = m.vertex_normals; out.add_geometry(m, node_name=name, geom_name=name); print(name, len(m.faces))

seg = '_bronchopulmonary_segment'
add('lobe_right_upper', rf'right_(apical|anterior|posterior){seg}', (.56, .23, .22), 12000, mottle=.16)
add('lobe_right_middle', rf'right_(medial|lateral){seg}', (.62, .29, .25), 8000, mottle=.16)
add('lobe_right_lower', rf'right_(superior|\w+_basal){seg}', (.47, .18, .19), 14000, mottle=.16)
add('lobe_left_upper', rf'left_(apical|anterior|posterior|lingula_\w+){seg}', (.56, .23, .22), 14000, mottle=.16)
add('lobe_left_lower', rf'left_(superior|\w+_basal){seg}', (.47, .18, .19), 14000, mottle=.16)
add('airway', r'trachea|bronchus$|carina|right_posterior_basal$', (.74, .62, .48), 22000)
add('pulmonary_arteries', r'pulmonary_(trunk|artery)', (.10, .09, .30), 6000, path=2)
add('pulmonary_veins', r'pulmonary_vein', (.45, .04, .04), 6000, path=2)
b = out.bounds; out.apply_translation(-b.mean(0)); out.apply_scale(2.0 / (b[1] - b[0])[1])
out.export('public/models/anatomical-lungs.glb', include_normals=True); print(out.bounds.round(2).tolist())
