import type { ReactNode } from "react";

function Drawing() {
  return (
    <svg viewBox="0 0 600 170" role="img" aria-label="Cross-section of a hollow model rocket">
      <path d="M20 85Q70 55 170 55H540V115H170Q70 115 20 85Z" />
      <path d="M45 85Q90 62 170 62H540M45 85Q90 108 170 108H540" />
      <path d="M440 55L485 10H525V55M440 115L485 160H525V115" />
      <path d="M430 74H535M430 96H535M445 62V74M445 96V108M520 62V74M520 96V108" />
      <path className="axis" d="M5 85H590" />
    </svg>
  );
}

export const sections: { id: string; title: string; body: ReactNode }[] = [
  { id: "overview", title: "Overview", body: <>
    <p className="lead">A Fusion 360 add-in that rebuilds an OpenRocket design as separate, hollow parts at the sizes you designed.</p>
    <Drawing />
    <p>OpenRocket is where you design and simulate a model rocket. Fusion 360 is where you prepare parts for making them. This add-in connects the two, so you do not have to redraw each tube and fin by hand.</p>
    <p>You choose one <code>.ork</code> file. You get a Fusion archive, an STL file for each part, and a report of anything that was skipped or approximated.</p>
    <p className="note">Status: early version. The file reader passed a test on a small sample rocket, but the geometry has not yet been verified inside Fusion 360. Check every model before printing or flying it.</p>
    <p><a className="button" href="/openrocket-to-fusion.zip" download>Download the add-in</a></p>
  </> },
  { id: "install", title: "Installation", body: <>
    <p>You need Autodesk Fusion on Windows or macOS. No extra Python packages are required.</p>
    <ol>
      <li>Download the zip and extract it somewhere permanent. Fusion loads the add-in from that folder.</li>
      <li>In Fusion, open Utilities, then Add-Ins, then Scripts and Add-Ins.</li>
      <li>Use the add button and select the <code>OpenRocketImporter</code> folder.</li>
      <li>Select the add-in and run it. A Convert ORK file command appears in the Add-Ins panel.</li>
    </ol>
    <h2>Updating</h2>
    <p>Stop the add-in, replace the folder with the new version, and run it again. If Fusion still behaves like the old version, restart Fusion.</p>
    <h2>Removing</h2>
    <p>Stop the add-in, remove it from the list, and delete the folder. Models you already exported are not affected.</p>
  </> },
  { id: "usage", title: "Converting a rocket", body: <>
    <ol>
      <li>Save your design in OpenRocket.</li>
      <li>In Fusion, choose Convert ORK file.</li>
      <li>Pick the file. A new design opens and the parts are built one by one.</li>
      <li>Read the message, then open the report.</li>
    </ol>
    <h2>What you get</h2>
    <p>A <code>fusion_export</code> folder appears next to your file:</p>
    <pre>{`fusion_export/
  MyRocket.f3d          editable Fusion archive
  MyRocket_report.txt   warnings and errors
  MyRocket_stl/
    01_Nose cone.stl
    02_Body tube.stl`}</pre>
    <p>Converting the same file again writes to the same names, so copy the folder first if you want to keep an earlier result.</p>
  </> },
  { id: "parts", title: "Supported parts", body: <>
    <div className="scroll"><table>
      <thead><tr><th>OpenRocket part</th><th>How it is built</th></tr></thead>
      <tbody>
        <tr><td>Nose cone</td><td>Revolved hollow or filled profile: conical, ogive, ellipsoid, power, parabolic or Haack</td></tr>
        <tr><td>Body tube</td><td>Hollow cylinder from radius, wall thickness and length</td></tr>
        <tr><td>Transition</td><td>Revolved profile between two diameters, with shoulders</td></tr>
        <tr><td>Fins</td><td>Trapezoidal, elliptical or freeform, one body per fin, with tabs</td></tr>
        <tr><td>Inner tube and coupler</td><td>Hollow cylinders at their set positions</td></tr>
        <tr><td>Centering ring and bulkhead</td><td>Flat ring or disc</td></tr>
        <tr><td>Engine block and launch lug</td><td>Short hollow cylinders</td></tr>
      </tbody>
    </table></div>
    <h2>Not included</h2>
    <p>Rail buttons, tube fins, pods and side boosters are not modelled. Motors, parachutes and mass objects are left out because they are not printed airframe parts.</p>
  </> },
  { id: "dimensions", title: "Dimensions and printing", body: <>
    <p>OpenRocket stores lengths in metres. Fusion’s programming interface works in centimetres, so the add-in multiplies by 100. A 0.3 m tube becomes 30 cm, which Fusion can show as 300 mm.</p>
    <p>Automatic radii are taken from neighbouring parts. If one cannot be worked out, conversion stops with a message instead of guessing.</p>
    <h2>Before you print</h2>
    <ul>
      <li>Dimensions are nominal. Add clearance where parts slide into each other, and test with a short ring first.</li>
      <li>Thin walls may not print well. Compare each wall with your nozzle width.</li>
      <li>Check the units and orientation in your slicer.</li>
      <li>Fin slots are not cut into tubes. Add them in Fusion if your fins have tabs.</li>
      <li>A printed part weighs differently from the material in your simulation. Weigh your parts, update OpenRocket, and check stability again before flying.</li>
    </ul>
  </> },
  { id: "limits", title: "Known limitations", body: <>
    <ul>
      <li>Fin cant is ignored and clusters appear as a single tube.</li>
      <li>Clipped transitions are approximated.</li>
      <li>Flipped nose cones need a manual check.</li>
      <li>A small internal lip may be added to join a shoulder to its wall.</li>
      <li>Parts are editable sketches, but they are not linked to named parameters.</li>
    </ul>
  </> },
  { id: "help", title: "Troubleshooting", body: <>
    <h2>The command is missing</h2>
    <p>Check that the add-in is running. The folder you added must contain both the <code>.py</code> file and the manifest with the same name.</p>
    <h2>Conversion failed</h2>
    <p>Open the report. It contains the error and where it happened.</p>
    <h2>A part is missing</h2>
    <p>Look for its name in the report. It may be unsupported, or Fusion may have rejected its sketch.</p>
    <h2>The size looks wrong</h2>
    <p>Measure the overall length and largest diameter in Fusion and compare them with OpenRocket.</p>
    <h2>Reporting a problem</h2>
    <p>Include your Fusion version, operating system, the report and, if you can share it, the <code>.ork</code> file.</p>
  </> },
  { id: "dev", title: "For developers", body: <>
    <pre>{`OpenRocketImporter/
  OpenRocketImporter.py       command and export
  ork.py                      reads files, computes profiles
  build.py                    creates Fusion geometry
  OpenRocketImporter.manifest
tests/test_ork.py`}</pre>
    <p><code>ork.py</code> does not import Fusion, so you can test it with plain Python:</p>
    <pre>python3 tests/test_ork.py</pre>
    <h2>Adding a part type</h2>
    <p>Teach the reader to return a revolved profile or a fin outline for the new tag. If it fits one of those two shapes, the builder needs no change. Then add a test with a small piece of sample XML.</p>
  </> },
];
