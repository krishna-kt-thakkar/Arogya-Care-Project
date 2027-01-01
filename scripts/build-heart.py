# Builds public/models/anatomical-heart.glb from HuBMAP HRA v1.3 VH_M_Heart + VH_M_Blood_Vasculature (CC BY 4.0).
# Usage: python3 scripts/build-heart.py VH_M_Heart.glb VH_M_Blood_Vasculature.glb
import sys, re, numpy as np, trimesh, fast_simplification

def parts(path, pattern):
    scene = trimesh.load(path)
    for node in scene.graph.nodes_geometry:
        if re.search(pattern, node, re.I):
            tf, name = scene.graph[node]
            m = scene.geometry[name].copy(); m.apply_transform(tf); yield node, m

# Outer chambers only: valves, septum and papillary muscles are never visible.
muscle = [m for _, m in parts(sys.argv[1], r'atrium|ventricle')]
lo, hi = trimesh.util.concatenate(muscle).bounds
size = hi - lo
groups = {  # name: (node pattern, linear RGB, triangle budget)
    'arteries': (r'aortic_arch|ascending_aorta|descending_aorta_a|brachiocephalic_artery|carotid_artery_a|subclavian_artery_a', (.36, .045, .04), 14000),
    'pulmonary': (r'pulmonary_(trunk|artery)', (.10, .09, .22), 8000),
    'veins': (r'vena_cava|pulmonary_vein', (.07, .05, .19), 10000),
    'coronary_arteries': (r'coronary_artery|marginal_artery$|marginal_branch|anterior_descending', (.55, .04, .03), 12000),
    'coronary_veins': (r'cardiac_vein|coronary_sinus', (.06, .04, .17), 8000),
}
out = trimesh.Scene()

def add(name, meshes, rgb, budget, mottle=0):
    m = trimesh.util.concatenate(meshes); m.merge_vertices()
    if len(m.faces) > budget:
        v, f = fast_simplification.simplify(m.vertices, m.faces, 1 - budget / len(m.faces))
        m = trimesh.Trimesh(v, f)
    # Keep vessels close to the heart instead of running down the torso.
    keep = ((m.triangles_center > lo - size * [.3, .12, .5]) & (m.triangles_center < hi + size * [.3, .6, .5])).all(1)
    m.update_faces(keep); m.remove_unreferenced_vertices()
    p = m.vertices / size.max() * 90
    n = np.sin(p[:, 0] + 2 * np.sin(p[:, 1] * .7)) * np.sin(p[:, 2] * 1.3 + np.sin(p[:, 0] * .5))
    col = np.clip(np.array(rgb) * (1 + mottle * n[:, None]), 0, 1)
    m.visual = trimesh.visual.ColorVisuals(m, vertex_colors=(np.c_[col, np.ones(len(col))] * 255).astype(np.uint8))
    _ = m.vertex_normals
    out.add_geometry(m, node_name=name, geom_name=name); print(name, len(m.faces))

add('myocardium', muscle, (.23, .028, .028), 50000, mottle=.22)
for name, (pattern, rgb, budget) in groups.items():
    add(name, [m for _, m in parts(sys.argv[2], pattern)], rgb, budget)
c = (lo + hi) / 2
out.apply_translation(-c); out.apply_scale(2.0 / size[1])
out.export('public/models/anatomical-heart.glb', include_normals=True)
print('bounds', out.bounds.round(2).tolist())
