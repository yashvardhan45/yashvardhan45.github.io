import math
from pathlib import Path

import bpy


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)


def make_material(name, color, metallic=0.0, roughness=0.35, emission=None):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    if emission:
        shader.inputs["Emission Color"].default_value = (*emission, 1)
        shader.inputs["Emission Strength"].default_value = 0.7
    return material


def parent_to_root(obj, root):
    obj.parent = root
    return obj


bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

root = bpy.data.objects.new("OrbitalCore", None)
bpy.context.collection.objects.link(root)

core_material = make_material(
    "Deep jade alloy",
    (0.25, 0.39, 0.16),
    metallic=0.72,
    roughness=0.24,
    emission=(0.12, 0.2, 0.06),
)
ring_material = make_material(
    "Signal green",
    (0.55, 0.72, 0.36),
    metallic=0.65,
    roughness=0.28,
    emission=(0.25, 0.4, 0.12),
)
accent_material = make_material(
    "Warm signal",
    (0.85, 0.34, 0.18),
    metallic=0.42,
    roughness=0.3,
    emission=(0.4, 0.1, 0.04),
)

bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.65)
core = bpy.context.object
core.name = "FacetedCore"
core.data.materials.append(core_material)
for polygon in core.data.polygons:
    polygon.use_smooth = True
parent_to_root(core, root)

bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.79)
shell = bpy.context.object
shell.name = "WireframeShell"
wire = shell.modifiers.new("Fine orbital mesh", "WIREFRAME")
wire.thickness = 0.006
wire.use_replace = True
shell.data.materials.append(ring_material)
parent_to_root(shell, root)

for index, (radius, tilt, material) in enumerate(
    (
        (1.05, (0.35, 0.15, -0.5), ring_material),
        (1.28, (1.1, 0.55, 0.2), ring_material),
        (1.5, (0.7, -0.75, -0.35), ring_material),
    )
):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=radius,
        minor_radius=0.008,
        major_segments=96,
        minor_segments=8,
    )
    ring = bpy.context.object
    ring.name = f"OrbitRing{index + 1}"
    ring.rotation_euler = tilt
    ring.data.materials.append(material)
    parent_to_root(ring, root)

for index, (radius, angle, height, material) in enumerate(
    (
        (1.52, 0.2, 0.4, ring_material),
        (1.3, 2.6, 0.7, accent_material),
        (1.08, 4.4, 0.8, make_material("Cool signal", (0.4, 0.48, 0.8), emission=(0.1, 0.15, 0.4))),
    )
):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.045)
    satellite = bpy.context.object
    satellite.name = f"Satellite{index + 1}"
    satellite.location = (
        math.cos(angle) * radius,
        math.sin(angle) * radius * height,
        math.cos(angle) * radius * height,
    )
    satellite.data.materials.append(material)
    for polygon in satellite.data.polygons:
        polygon.use_smooth = True
    parent_to_root(satellite, root)

bpy.ops.object.select_all(action="DESELECT")
for obj in [root, *root.children]:
    obj.select_set(True)
bpy.context.view_layer.objects.active = root
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT / "blender" / "orbital_core.blend"))
bpy.ops.export_scene.gltf(
    filepath=str(ASSETS / "orbital-core.glb"),
    export_format="GLB",
    use_selection=True,
)
