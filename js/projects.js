/* ==========================================================================
   PROJECT DATA
   ---------------------------------------------------------------------------
   To add a new project:
   1. Add an object to the appropriate array below (concepts or useCases)
   2. Give it a unique `id` (e.g., "p-my-project") and clean URL `slug` (e.g., "my-project")
   3. Fill in title, description, meta, and the html content (use root-relative
      paths like "/assets/images/..." so they work on /projects/<slug>)
   4. Optional: run `node scripts/generate-routes.mjs` to create a static
      `/projects/<slug>/index.html` with pre-rendered SEO meta tags
      (404.html also handles dynamic SPA routing automatically on GitHub Pages).
   
   To reorder projects: just move the object up or down in the array.
   To remove a project: delete or comment out its object.
   ========================================================================== */

const projectsConfig = {

  /* ---------- Concepts (Personal Work) ---------- */
  concepts: [
    {
      id: "p-spectracal",
      slug: "spectracal-ar",
      title: "SpectraCal AR: Spatial Lab Diagnostics and Calibration",
      description: "Spatial clinical diagnostics and calibration HUD built on IBM Carbon Monochrome, five OOUX hardware objects, counterfactual XAI, and Freeze Frame bench ergonomics.",
      meta: "Spatial AR & MedTech",
      html: `
        <h1>SpectraCal AR: Spatial Lab Diagnostics and Calibration</h1>
        <p class="project-subtitle">IBM Carbon Monochrome Spatial HUD, Five Object OOUX Architecture, Counterfactual XAI, and Hands Free Bench Calibration</p>

        <div class="project-meta-strip">
          <div><strong>Role:</strong> UX/UI and Visual Designer (Spatial Architecture, OOUX, Design Systems, Coded Prototyping)</div>
          <div><strong>Design System:</strong> IBM Carbon Monochrome (0px Sharp Geometry, 8px Spatial Grid)</div>
          <div><strong>Typography:</strong> Geist (Spatial Headers), Inter (Body), IBM Plex Mono (Tabular Telemetry)</div>
          <div><strong>Compliance Scope:</strong> WCAG 2.2 AA and AAA, IEC 62366 1, CLIA, ISO 15189</div>
        </div>

        <!-- Viewport & Orientation Warning -->
        <div class="viewport-warning-banner" role="note" aria-label="Viewport recommendation warning">
          <span class="viewport-warning-icon" aria-hidden="true">(!)</span>
          <div>
            <strong>Warning:</strong> Due to the spatial HUD complexity, bilateral thumb rails, and multi channel telemetry controls, the embedded HTML prototypes should be viewed on <strong>desktop</strong> or in <strong>landscape orientation on phones</strong> (tap Full Screen on mobile for live camera diagnostics).
          </div>
        </div>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Two Interactive Spatial AR HTML Prototypes
          </div>
          <p class="prototype-lead">
            <strong>Interactive Spatial Sandboxes:</strong> Test both coded prototypes below: the <strong>Open Chassis CAD Telemetry HUD</strong> (<code>BAY 01</code> through <code>BAY 04</code> vector schematic) and the mobile ready <strong>Live Camera Spatial AR Diagnostic Prototype</strong> (rear and front mobile WebRTC camera feed, live luminance and hand occlusion detection, draggable spatial pins, 5.0 second stabilization verification, and photographic Freeze Frame capture).
          </p>
          <div class="prototype-actions">
            <a href="/spectracal-ar-camera.html" target="_blank" rel="noopener noreferrer" class="btn primary">Launch Live Camera AR Prototype (Mobile &amp; Desktop ↗)</a>
            <a href="/spectracal-ar.html" target="_blank" rel="noopener noreferrer" class="btn">Launch Open Chassis CAD HUD (Full Screen ↗)</a>
            <a href="/prototypes/spectracal-ar/SPECTRACAL_AR_ANTIGRAVITY_HANDOFF.md" target="_blank" rel="noopener noreferrer" class="btn">Master Handoff Spec (.md) ↗</a>
          </div>
        </div>

        <!-- Live Embedded Interactive Spatial Prototype 1: CAD Schematic HUD -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">spectracal-ar.html : Open Chassis CAD Telemetry HUD</div>
            <a href="/spectracal-ar.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open SpectraCal AR CAD HUD prototype in new window">↗ Full Screen</a>
          </div>
          <div class="device-frame-container" style="height: 820px; background: #161616;">
            <iframe src="/spectracal-ar.html" allow="camera; fullscreen" title="SpectraCal AR Open Chassis CAD Diagnostics Prototype" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Prototype 1 (Open Chassis CAD Schematic HUD) running live above. Select any bay in non linear order, test scenario presets (Intake Occlusion, Optical Drift, Rotor Thermal), toggle Freeze Frame or Tracking Lost, and export the JSON calibration log.</p>
        </div>

        <blockquote>
          <strong>Portfolio Codename and Evidence Note:</strong> SpectraCal is an active registered trademark of Portrait Displays, Inc. It is retained here strictly as an educational portfolio concept codename (commercial alternatives: OptiTrace AR or MetroLens AR). All clinical and industrial metrics below clearly distinguish published peer reviewed domain research from prototype validation targets.
        </blockquote>

        <h2>1. UX Research Synthesis: Split Attention in Sterile Clinical Labs</h2>
        <p>Clinical laboratory technicians, in house biomedical equipment specialists (BMETs), and OEM field service engineers servicing automated blood chemistry and immunoassay analyzers operate under acute emergency room turnaround pressure. When an instrument faults, technicians wearing wet nitrile gloves must repeatedly look away from cramped fluidic bays to search across 400 page linear PDF service manuals.</p>
        <ul>
          <li><strong>Primary Persona (Clinical Lab Technician and In House BMET):</strong> Wears nitrile gloves continuously, sanitizes enclosures with 10 percent bleach or 70 percent isopropyl alcohol, relies on pump startup acoustics during diagnostics, and experiences severe wrist torque when holding a 10 inch tablet with one hand while calibrating hardware.</li>
          <li><strong>43 Gaze Shifts Across a Single Multi Fault Repair:</strong> Auditing an illustrative manual repair (alarm triage, PDF chapter search, fluidics inspection, optical discrimination, rear panel check, and CMMS logging) exposed roughly 44 minutes of cumulative delay caused by manual cross referencing, glove removal to use laptop keyboards, and linear checks across healthy subsystems.</li>
          <li><strong>Core UX Goal:</strong> Anchor live sensor telemetry (pressure in <code>bar</code>, thermal load in <code>°C</code>, calibration drift in <code>%</code>) and access latches directly onto physical submodules, prune healthy bays immediately, and lock the spatial overlay in <strong>Freeze Frame</strong> mode so the tablet can sit flat on the bench for two handed calibration.</li>
        </ul>

        <h2>2. Ergonomic Guardrails and IBM Carbon Monochrome Design System</h2>
        <p>Brushed stainless steel frames and white polycarbonate instrument doors under <code>1,000 lux</code> overhead laboratory lighting wash out standard translucent AR overlays. To guarantee instant clinical legibility, every component enforces the <strong>IBM Carbon Design System</strong> adapted into a strict <strong>Monochrome Theme</strong> with <code>0px</code> sharp geometry on an <code>8px</code> spatial grid (<code>2px</code> micro increments, <code>24px</code> section padding).</p>
        <ul>
          <li><strong>Gloved Tablet Ergonomics:</strong> Every spatial pin, stepper, and utility action enforces a <code>48x48px</code> minimum touch floor (scaling up to <code>64px</code> corner controls for <code>Object Drawer</code> and <code>Freeze Frame</code> along bilateral 10 inch tablet thumb rails) with at least <code>8px</code> separation between adjacent targets.</li>
          <li><strong>Zero Jitter Telemetry Typography:</strong> Pairs <code>Geist</code> (600, 700) for submodule headers and <code>Inter</code> (400, 500, 600) for procedural copy with <code>IBM Plex Mono</code> enforcing <code>tabular-nums</code> and <code>slashed-zero</code> so live sensor values never shift horizontally while dragging calibration controls.</li>
        </ul>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Semantic Token Role</th>
                <th>Dark Mode (Default)</th>
                <th>Light Mode</th>
                <th>WCAG 2.2 Contrast Verification</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Canvas Background</strong></td>
                <td><code>#161616</code> (Gray 100)</td>
                <td><code>#F4F4F4</code> (Gray 10)</td>
                <td>Neutral non distracting clinical backdrop</td>
              </tr>
              <tr>
                <td><strong>Elevated Layer 01</strong></td>
                <td><code>#262626</code> (Gray 90)</td>
                <td><code>#FFFFFF</code> (White)</td>
                <td>Primary inspection card surface</td>
              </tr>
              <tr>
                <td><strong>Elevated Layer 02</strong></td>
                <td><code>#393939</code> (Gray 80)</td>
                <td><code>#E0E0E0</code> (Gray 20)</td>
                <td>Secondary buttons, borders, and inset controls</td>
              </tr>
              <tr>
                <td><strong>Translucent HUD Scrim</strong></td>
                <td><code>rgba(22, 22, 22, 0.92)</code> + 12px blur</td>
                <td><code>rgba(255, 255, 255, 0.94)</code> + 12px blur</td>
                <td>Stabilizes 1,000 lux overhead specular glare</td>
              </tr>
              <tr>
                <td><strong>Primary Text</strong></td>
                <td><code>#F4F4F4</code> (Gray 10)</td>
                <td><code>#161616</code> (Gray 100)</td>
                <td><strong>13.8:1 Dark / 18.1:1 Light (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Secondary Telemetry Labels</strong></td>
                <td><code>#C6C6C6</code> (Gray 30)</td>
                <td><code>#393939</code> (Gray 80)</td>
                <td><strong>8.9:1 Dark / 11.5:1 Light (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Primary CTA Button</strong></td>
                <td><code>#3DDBD9</code> fill / <code>#161616</code> ink</td>
                <td><code>#7833F0</code> fill / <code>#FFFFFF</code> ink</td>
                <td><strong>11.1:1 Dark (AAA) / 6.4:1 Light (AA)</strong></td>
              </tr>
              <tr>
                <td><strong>Critical Alarm (!)</strong></td>
                <td><code>#FA4D56</code></td>
                <td><code>#DA1E28</code></td>
                <td>Dual encoded: Solid Octagon + <code>!</code></td>
              </tr>
              <tr>
                <td><strong>Calibration Drift (~)</strong></td>
                <td><code>#F1C21B</code> (<code>#161616</code> ink on fill)</td>
                <td><code>#B28600</code> border / <code>#7A5C00</code> ink</td>
                <td>Dual encoded: Solid Triangle + <code>~</code></td>
              </tr>
              <tr>
                <td><strong>Verified Tolerance (OK)</strong></td>
                <td><code>#42BE65</code></td>
                <td><code>#198038</code></td>
                <td>Dual encoded: Solid Circle + <code>OK</code></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>3. Three Zone Spatial HUD Architecture and Graceful Degradation</h2>
        <p>To keep the central 10 degree optical work cone unobstructed while servicing live fluidics and optics, the interface divides spatial information into three disciplined HUD zones:</p>
        <ol>
          <li><strong>Zone 1 (World Anchored Hardware Pins):</strong> Anchors <code>BAY 01</code> through <code>BAY 04</code> directly onto physical latches, valves, and sensors via orthogonal SVG tethers. Healthy assemblies remain calm monochrome with an <code>OK</code> glyph while faulted bays surface dual encoded <code>!</code> or <code>~</code> markers for non linear triage.</li>
          <li><strong>Zone 2 (Contextual Inspection Card):</strong> Right docked progressive disclosure panel presenting live pressure, thermal load, and drift gauges against OEM tolerance envelopes, nested cartridge and sensor specs, counterfactual XAI root cause evidence, and single tap <code>48x48px</code> steppers paired with every range slider (WCAG 2.2 SC 2.5.7).</li>
          <li><strong>Zone 3 (Screen Anchored Utility Dock):</strong> Persistent bottom dock housing the <strong>Freeze Frame</strong> lock (capturing a 2D canvas snapshot with single tap zoom controls for two handed bench work), live verification progress (<code>X / 4 BAYS VERIFIED</code>), JSON log export, and <strong>Tracking Loss</strong> recovery (immediately hiding unanchored world pins and opening the cached Object Inventory Drawer whenever optical SLAM drops).</li>
        </ol>

        <h2>4. Master OOUX System Architecture: Five Hardware Objects</h2>
        <p>Defining hardware nouns before sketching workflows eliminates shapeshifting cards and binds every spatial pin, inspection panel, and audit log entry to a single five object contract:</p>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Object</th>
                <th>Core Attributes</th>
                <th>Relationships</th>
                <th>Primary Actions (CTAs)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Analyzer Unit</strong></td>
                <td>Model ID (<code>AU480 CHEM 02</code>), serial (<code>SN 480 9921</code>), operating state (<code>STANDBY</code>, <code>SERVICE</code>, <code>CLEARED</code>), ambient temp (<code>°C</code>), active fault count</td>
                <td>Contains 4 Submodule Bays; logs Diagnostic Faults</td>
                <td>Anchor Spatial Mesh, Toggle Service Mode, Export Calibration Log</td>
              </tr>
              <tr>
                <td><strong>Submodule Bay</strong></td>
                <td>Bay name (<code>BAY 01: Fluidics Manifold</code>, <code>BAY 02: Optical Reader</code>, <code>BAY 03: Reagent Rotor</code>, <code>BAY 04: Centrifuge Drive</code>), latch state, pressure (<code>bar</code>), thermal load (<code>°C</code>), drift (<code>%</code>)</td>
                <td>Belongs to Analyzer Unit; houses Consumable Cartridges and Calibration Targets</td>
                <td>Unlock Service Latch, Prime Fluid Line, Isolate Module</td>
              </tr>
              <tr>
                <td><strong>Consumable Cartridge</strong></td>
                <td>Reagent name (<code>CELLPACK DCL</code>, <code>Fluorocell WDF</code>, <code>ISE Buffer Pack</code>), lot number, expiry countdown (<code>days</code>), remaining volume (<code>mL</code>)</td>
                <td>Installed inside Submodule Bay; triggers low stock or expiry alerts</td>
                <td>Scan and Verify Lot, Prime Reagent Line, Eject Cartridge</td>
              </tr>
              <tr>
                <td><strong>Calibration Target</strong></td>
                <td>Sensor ID (<code>P SENS 01</code>, <code>OPT WAV 02</code>, <code>TH ROT 03</code>, <code>RPM DRV 04</code>), physical offset (<code>x, y, z mm</code>), live reading, tolerance band</td>
                <td>Anchored to Submodule Bay; resolves Diagnostic Faults</td>
                <td>Zero Optical Sensor, Capture Baseline, Confirm Alignment</td>
              </tr>
              <tr>
                <td><strong>Diagnostic Fault</strong></td>
                <td>Error code (<code>ERR 2015</code>, <code>ERR 3042</code>, <code>ERR 4091</code>, <code>ERR 5110</code>), severity tier, root cause confidence (<code>%</code>), multi channel sensor evidence</td>
                <td>Linked to Submodule Bay and Calibration Target</td>
                <td>Inspect XAI Evidence, Launch Non Linear Recovery, Override and Log</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p><strong>Hands Free Threshold State Machine:</strong> As a technician adjusts a physical regulator or optical zero screw, the bay transitions automatically through <code>01 Critical Fault (!)</code>, <code>02 Drift Warning (~)</code>, <code>03 Stabilizing</code> (confirming the live telemetry stream holds steady inside the OEM band without oscillation), and <code>04 Verified (OK)</code> without requiring extra gloved taps on the tablet glass.</p>

        <h2>5. Explainable AI (XAI) and Human Actuation Boundaries</h2>
        <p>In regulated clinical diagnostics, black box AI directives erode technician trust and violate laboratory quality governance. SpectraCal AR restricts AI strictly to multivariate perception while preserving human authority over every physical actuation:</p>
        <ul>
          <li><strong>Counterfactual XAI Evidence Cards:</strong> Rather than issuing an opaque "Replace Pump" alert on <code>BAY 01 (ERR 2015 | 91% Confidence)</code>, Zone 2 surfaces corroborating physical evidence: <em>"Manifold pressure dropped 0.38 bar below baseline while pump housing temperature rose 3.6 °C above nominal threshold."</em> Operators can record an alternate root cause at any moment via <strong>Override and Log</strong>.</li>
          <li><strong>AI Automated Tier:</strong> Multivariate anomaly correlation across pressure, thermal, and optical channels, spatial pin highlighting, Zone 3 priority sorting, and structured JSON calibration log drafting.</li>
          <li><strong>Human Confirmed Tier:</strong> Fluid line priming, optical baseline zeroing, and counterfactual root cause overrides.</li>
          <li><strong>Strictly Human Only Tier:</strong> Physical service latch unlocking, component replacement, safety interlock overrides, and final clinical QC release.</li>
        </ul>

        <h2>6. Competitive Positioning, Stakeholder Value, and Validation Benchmarks</h2>
        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Dimension</th>
                <th>PDF Service Manuals</th>
                <th>Basic AR Viewers</th>
                <th>SpectraCal AR (Spatial OOUX)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Repair Speed</strong></td>
                <td>Slow chapter search across 400 page manuals</td>
                <td>Rigid linear floating checklists</td>
                <td>Non linear bay jumping with live coupled sensor evidence</td>
              </tr>
              <tr>
                <td><strong>Error Prevention</strong></td>
                <td>Passive text prone to misdiagnosis</td>
                <td>Unbound arrows with no live telemetry</td>
                <td>Live OEM tolerance envelopes, XAI evidence, and auto verification</td>
              </tr>
              <tr>
                <td><strong>Gloved Usability</strong></td>
                <td>Requires removing gloves or touching keyboards</td>
                <td>Small targets and one handed tablet fatigue</td>
                <td>48x48px minimum hit floors, steppers, and hands free Freeze Frame</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul>
          <li><strong>For Lab Directors (Uptime and Audit Readiness):</strong> Protects emergency STAT turnaround times and exports timestamped JSON calibration trails aligned with CLIA and ISO 15189 accreditation.</li>
          <li><strong>For Service Engineers (Speed and Gloved Clarity):</strong> Anchors exact tolerance deltas onto physical submodules and locks views in Freeze Frame so both gloved hands stay on tools.</li>
          <li><strong>Calibrated Validation Benchmarks:</strong> Targets a <strong>78.6%</strong> gaze shift reduction benchmark cited in peer reviewed clinical AR research (PMC12708687) and a <strong>14.9%</strong> faster complex maintenance completion benchmark cited in industrial AR studies (MDPI 2024), paired with verified <strong>11.1:1</strong> WCAG 2.2 AAA dark mode primary CTA contrast.</li>
        </ul>

        <h2>7. Live Camera Spatial AR Diagnostic Prototype (Mobile and Desktop WebRTC)</h2>
        <p>To test real optical lighting, gloved touch ergonomics, and spatial anchoring beyond static CAD vectors, this dedicated live camera prototype connects directly to mobile rear and front cameras (or desktop webcams) completely locally in browser memory. Point your phone in landscape mode at any desk object, tap <code>ANCHOR PINS</code> to drag hardware bays onto real surfaces, cover your lens with your hand to trigger automatic live occlusion detection (<code>Edge State E1: Tracking Lost</code>), hold the guarded actuation button for <code>1.5 s</code>, and capture a photographic 2D <strong>Freeze Frame</strong> snapshot:</p>

        <!-- Embedded Mobile Friendly Live Camera Spatial AR Prototype -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">spectracal-ar-camera.html : Live Mobile &amp; Desktop Camera Spatial AR Prototype</div>
            <a href="/spectracal-ar-camera.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open live camera AR prototype in new window">↗ Full Screen Camera</a>
          </div>
          <div class="device-frame-container" style="height: 780px; background: #10141c;">
            <iframe src="/spectracal-ar-camera.html" allow="camera; fullscreen" title="SpectraCal AR Live Camera Spatial Diagnostics Prototype" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Prototype 2 (Live Camera Spatial AR Diagnostics) embedded above. Adapted for mobile rear and front cameras in landscape and portrait viewports, or tap Full Screen Camera to test directly on your phone.</p>
        </div>
      `
    },
    {
      id: "p-brezza",
      slug: "brezza",
      title: "Brezza: Breathing Room for AI Native BNPL",
      description: "AI-native financial wellness & BNPL experience built with OOUX, probabilistic forecasting, CCD2, and EU AI Act guardrails.",
      meta: "Fintech & AI",
      html: `
        <h1>Brezza: Breathing Room for AI Native BNPL</h1>
        <p class="project-subtitle">AI-Native Financial Wellness, OOUX Architecture & Regulatory UX (CCD2 &amp; EU AI Act)</p>

        <div class="project-meta-strip">
          <div><strong>Role:</strong> Senior UX/UI Designer &amp; Prototyper</div>
          <div><strong>Scope:</strong> End-to-end concept, Brand Identity, OOUX Architecture, Regulatory UX (CCD2 &amp; EU AI Act), Interactive HTML/CSS/JS Prototype</div>
          <div><strong>Tools:</strong> OOUX / ORCA, Figma, Vanilla HTML/CSS/JS, Shared JSON State Architecture</div>
        </div>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Standalone Interactive HTML Prototype
          </div>
          <p class="prototype-lead">
            <strong>Interactive Prototype:</strong> Explore Brezza live in the 390px mobile shell below. Toggle between <strong>Solvent User</strong> and <strong>Stacked Risk User</strong>, flip between <strong>Cloud Mist</strong> (Light) and <strong>Starlit Riviera</strong> (Dark), inspect the 20-dot Quantile Dotplot, test Predict-Before-Reveal positive friction, adjust ERC-7715 AI mandates, and recalculate live counterfactual DTI to unlock approval or contest via human review.
          </p>
          <div class="prototype-actions">
            <a href="/brezza.html" target="_blank" rel="noopener noreferrer" class="btn primary">Launch Standalone Prototype (Full Screen ↗)</a>
            <a href="/prototypes/brezza/index.html" target="_blank" rel="noopener noreferrer" class="btn">Direct Folder Link ↗</a>
          </div>
        </div>

        <!-- Live Embedded Interactive Device Frame -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">brezza.html — Standalone Interactive Prototype (390×844px Shell + Presenter Controls)</div>
            <a href="/brezza.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open Brezza prototype in new window">↗ Full Screen</a>
          </div>
          <div class="device-frame-container" style="height: 760px;">
            <iframe src="/brezza.html" title="Brezza Interactive BNPL Prototype" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Interactive prototype running live above. Switch between Solvent and Stacked Risk profiles in the top presenter bar to watch positive friction, Quantile Dotplots, and XAI recourse adapt in real time.</p>
        </div>

        <h2>1. The Spark: A Hot Summer in Italy and Quiet Financial Stress</h2>
        <p>Most fintech case studies start with a market chart or a stakeholder deck. This one actually started over late evening coffees during my summer in Italy. I spend a lot of time going back and forth there, splitting days between the noise of Rome and slower afternoons down by the coast, and you start noticing how people around you really handle everyday money when you sit with them long enough.</p>
        <p>A few of my friends there use buy now, pay later apps like Klarna all the time for normal life stuff; a new pair of shoes, a train ticket home, a small appliance for a rented flat. On the surface it looked smooth and harmless. Then one humid evening in Trastevere, a friend was scrolling through her phone looking genuinely stressed, and I saw the real hardships hiding behind those cute pastel screens. She had three overlapping plans running across different shops and had lost track of when the next chunk was coming out of her account. On top of that, she had returned a coat two weeks earlier, yet the app kept pulling installments while the refund sat frozen in support limbo. Another friend got hit with a cold, automated credit decline right at checkout; no explanation, no idea if his credit score just took a hit, and zero way to talk to an actual human about it.</p>
        <p>Watching that happen up close stuck with me. Buy now, pay later wasn't broken because splitting a payment is inherently bad; it was broken because the interfaces were designed to hide the weight of borrowing until it was too late. Sitting out by the water a few days later, feeling that warm Mediterranean air, the name <strong>Brezza</strong> clicked. It means "breeze" in Italian, evoking lightness, clarity, and actual breathing room. I wanted to build an AI-native financial wellness and BNPL experience that feels like opening a window in a stuffy room; joyful and sunlit on the outside, deeply protective and honest underneath.</p>

        <h2>2. Diagnosing the Trap: Super App Bloat vs. Human Clarity</h2>
        <p>When I dug deeper into the research behind current BNPL platforms, the gap between marketing and reality was pretty stark. Legacy apps like Klarna have slowly morphed into noisy shopping malls; store directories, loyalty cards, promo feeds, and pre-selected credit buttons all nudging you to spend before your brain catches up.</p>
        <p>In <em>Evil by Design</em>, Chris Nodder talks about how interfaces exploit our fast, impulsive habits, pointing out that persuasive patterns cross into manipulation the moment they serve a short-term conversion metric at the expense of the user's actual wellbeing. That is exactly what pastel-colored split pay buttons do; they mask the full cash price, hide active debt across other merchants, and turn a credit agreement into an impulse tap.</p>
        <p>At the same time, European regulation is finally catching up to these patterns. The EU Consumer Credit Directive 2 (CCD2) and the EU AI Act are forcing a hard reset on how credit, transparency, and automated decisions have to work. Instead of treating legal compliance like boring fine print tacked onto the bottom of a modal, I treated CCD2 and the EU AI Act as my core UX requirements:</p>
        <ul>
          <li>Full cash price must sit visibly dominant above any split amount, paired with the mandatory Art. 8 borrowing warning ("Borrowing money costs money") and zero pre-selected payment boxes under Art. 15.</li>
          <li>Users need clear visibility into cross-merchant debt before committing, plus a statutory Day 1 to 7 withdrawal notice under Art. 10(1).</li>
          <li>Automated credit declines can no longer be dead ends; under CCD2 Art. 18(8), Art. 19(6), and EU AI Act Art. 86, people have the right to inspect data provenance, understand the exact decision thresholds, and contest the result through meaningful human review.</li>
        </ul>

        <h2>3. Architecture First: OOUX and Elevating the AI Mandate</h2>
        <p>Before opening a canvas or picking a single color, I stepped back and mapped the system using Object-Oriented UX (OOUX) and the ORCA framework. One of the most grounding principles from Sophia Prater's OOUX methodology is simple:</p>
        <blockquote>"People think in objects, not in actions. Design the objects first, then the actions."</blockquote>
        <p>Most fintech teams jump straight into linear checkout wizards, which is how you end up with buried settings, disconnected return flows, and mysterious AI popups. When we ran noun foraging and relationship mapping for an agentic financial product, one insight changed the whole architecture: <strong>"Agentic Delegation" could not just be a hidden toggle inside account settings</strong>. It needed to be elevated into a first-class object: <strong>The AI Mandate</strong>.</p>
        <p>Isolating the Mandate from static Accounts and fleeting Transactions gives users a real, understandable thing they can inspect, throttle, pause, or revoke without panic. Mapping the Nested Object Matrix (NOM) locked down four non-negotiable structural rules:</p>
        <ul>
          <li><strong>A User has many Mandates:</strong> You might delegate recurring utility checks to one assistant and a capped shopping budget to another, viewing all of them in one calm hub.</li>
          <li><strong>A Mandate belongs to one Agent:</strong> Tight coupling stops scope creep and confused liability; an agent can never silently borrow permissions meant for a different service.</li>
          <li><strong>A Mandate has many Transactions:</strong> Every automated action links directly back to the exact permission that authorized it, making auditing effortless.</li>
          <li><strong>An Account has many Mandates:</strong> A single checking account can safely fund multiple bounded guardrails at once, mapped to real protocols like Open Banking VRPs, ERC-7715, and the Agentic Commerce Protocol.</li>
        </ul>
        <p>In the final prototype, every single OOUX object (<code>cartOrder</code>, <code>predictedState</code>, <code>delegationMandate</code>, <code>dynamicCTA</code>, and <code>xaiScorecard</code>) lives inside one shared JSON state store so the interface behaves like a living system rather than disconnected static screens.</p>

        <h2>4. Visual Identity: Daylight Over Pastel Masking</h2>
        <p>Coming back from Italy, I wanted the visual system to feel warm, airy, and unmistakably European, without slipping into the fake softness that hides debt. As Paul Rand wrote in <em>Conversations with Students</em>:</p>
        <blockquote>"Simplicity is not the goal. It is the by-product of a good idea and modest expectations."</blockquote>
        <p>And in <em>How Design Makes Us Think</em>, Sean Adams reminds us that visual form, color, and typography carry emotional weight before a user reads a single sentence. If a financial app looks like a candy store, people treat debt like candy. If it looks like a cold legacy bank spreadsheet, people get anxious and close it.</p>
        <p>For Brezza, I built a dual-theme visual system inspired by the sunlit coast and calm evening air:</p>
        <ul>
          <li><strong>Cloud Mist (Light Mode) &amp; Starlit Riviera (Dark Mode):</strong> High luminance surfaces paired strictly with WCAG 2.2 AA dark ink contrast so numbers never fade into the background.</li>
          <li><strong>Brand Palette &amp; Motif:</strong> Lowercase <code>brezza</code> wordmark paired with a Cerulean Breeze (<code>#0284C7</code>) and Limoncello Sun (<code>#FACC15</code>) wind wave ribbon, custom SVG Mediterranean coastal arches, lemon groves, and airy linear icons like a paper airplane with a shield.</li>
          <li><strong>Typographic Discipline:</strong> Warm geometric display headings in <strong>Outfit</strong> paired with clean functional <strong>Plus Jakarta Sans</strong>, enforcing <code>tabular-nums</code> across every balance, chart, and interactive slider so numbers never jitter when recalculating live.</li>
          <li><strong>Grid &amp; Rhythm:</strong> Strict 8×8px base grid with generous breathing room so every financial warning lands calmly rather than shouting at the user.</li>
        </ul>
        <p>As Wilbert O. Galitz puts it in <em>The Essential Guide to User Interface Design</em>:</p>
        <blockquote>"The best interface is one that is not noticed, and one that permits the user to focus on the information and task at hand instead of the mechanisms used to present the information and perform the task."</blockquote>

        <h2>5. Cutting the Bloat: Onboarding and the Liquidity Hub</h2>
        <p>To fix the chaos I saw my friends dealing with, I stripped out every piece of super app clutter; no store directory, no sponsored shopping carousel, no loyalty wallet, and no endless login maze.</p>
        <ol>
          <li><strong>First Impressions &amp; 1-Step Open Banking Sync:</strong> Onboarding opens with sunlit coastal art and a plain-language promise; Brezza connects via PSD2 Open Banking to read your real cash flow instead of guessing.</li>
          <li><strong>Safe to Spend vs. Safeguarded Essentials:</strong> Instead of showing one tempting "spending limit" that ignores your rent, the Home hub clearly separates <em>Available to Spend</em> (€2,340.00 for a solvent shopper vs. €1,210.00 for a stacked risk profile) from safeguarded rent and monthly bills.</li>
          <li><strong>Cross-Merchant Plan Aggregation:</strong> Every active split across every store sits on one timeline, alongside a direct card for your active AI Delegation Mandate cap and instant kill switch.</li>
        </ol>

        <h2>6. Flow A: Checkout, Probabilistic Forecasting, and Positive Friction</h2>
        <p>This flow tackles the hardest moment in BNPL; the split second at checkout where impulse usually wins. To make the prototype truly demonstrable for reviewers, I built a live top bar toggle switching between a <strong>Solvent User</strong> and a <strong>Stacked Risk User</strong>, so you can watch the exact same <code>Initiate_Checkout</code> flow adapt its friction in real time.</p>

        <h3>A1. Neutral CCD2 Checkout Selector</h3>
        <p>No pre-ticked radio buttons (CCD2 Art. 15). The full cash price (€450.00) sits bold and dominant right above the 3-month split (€150 per month), alongside the Art. 8 borrowing notice and an unmissable cross-merchant badge reminding you that you already have active plans running across stores.</p>

        <h3>A2. The 6-Week Cumulative Debt Timeline (<code>PREDICTED STATE</code>)</h3>
        <p>Numbers in a table rarely stop people from overextending. Instead, Brezza renders a 6-week liquidity curve with pinned <strong>Cash Today</strong> (€1,180) and <strong>6-Week Low</strong> (€95 on Day 28) KPIs. A solid line tracks observed history up to "Today", then shifts into a dashed forecast line with an expanding confidence band, letting you toggle between your <em>Current Baseline</em> and <em>+ This €450 Split</em>.</p>
        <p>To avoid Deterministic Construal Error (where people mistake a single forecast line for a guaranteed future), I paired the chart with a <strong>20-Dot Quantile Dotplot</strong>. Each dot represents a 5% probability against your €250 rent and utility buffer. In Stacked Risk mode, breach dots drop below the safety line, backed by plain frequency copy explaining exactly how many out of 20 likely cash-flow scenarios dip below your €250 safety buffer.</p>

        <h3>A3. Dynamic CTA, Cognitive Forcing, and Mandate Attenuation</h3>
        <p>In <strong>Solvent Mode</strong>, the checkout stays light; a fast Tier 1 biometric confirmation lets you breeze right through.</p>
        <p>In <strong>Stacked Risk Mode</strong>, breach risk crosses 20%, so the primary CTA enters a locked state (<code>LOCKED_PENDING_CFF</code>). Rather than scolding the user, Brezza introduces gentle, smart positive friction:</p>
        <ul>
          <li><strong>Predict Before Reveal:</strong> A quick interactive slider asks you to confirm your combined monthly commitment across all active plans (€320 + €150 = €470 per month) before unlocking the confirm button, breaking System 1 autopilot.</li>
          <li><strong>ERC-7715 / ACP Mandate Attenuation Drawer:</strong> Right inside the flow, you can dial down your AI shopping assistant's autonomous allowance (for example, capping <code>max_amount</code> from €450 down to €150 per installment), shorten the expiry window, or flip a non-destructive <strong>"Pause AI Agent"</strong> toggle without permanently wiping your setup.</li>
        </ul>

        <h3>A4. Calm Confirmation and the 1-Tap Return Lifeline</h3>
        <p>Remembering my friend stuck paying for a coat she had already mailed back, the confirmation screen and Plans tab keep a <strong>1-tap "Report a return / Pause payment"</strong> lifeline front and center, paired with explicit notice of the CCD2 Art. 10(1) Day 1 to 7 statutory withdrawal reminder. No hunting through chatbot dead ends just to freeze an installment.</p>

        <h2>7. Flow B: Turning a Credit Decline Into Algorithmic Recourse</h2>
        <p>Nothing destroys trust faster than an opaque rejection. When a user tries a €600 split and the underwriting model says no, Brezza never throws a generic red error card. Instead, it renders a relational <strong>Four-Part XAI Scorecard</strong>:</p>
        <ol>
          <li><strong>Clear Decision &amp; Anxiety-Reducing Microcopy:</strong> Right at the top, the verdict stays constructive: <em>"We cannot approve a €600 split today. You are eligible for up to €350 today."</em> Directly beneath it sits calm reassurance: <em>"No money was taken, and checking eligibility did not affect your credit score."</em></li>
          <li><strong>Deterministic Rules &amp; Clickable Data Provenance:</strong> Instead of vague excuses, Brezza surfaces the exact top two breached thresholds (Projected DTI against a 35.0% limit, and concurrent active BNPL plans against a max of 2) with inspectable provenance pills for the <strong>Fabrick Open Banking Feed</strong> (synced 2 minutes ago) and the <strong>National Credit Register</strong> inquiry under CCD2 Art. 19(6).</li>
          <li><strong>Live Counterfactual Recourse (DiCE):</strong> Knowing <em>why</em> you got declined only helps if you know <em>what changes the answer</em>. Brezza gives model-verified paths you can test live. Sliding the immediate path simulates a <strong>€350 split + €250 paid now</strong>, recalculating projected DTI in real time below 35.0% (turning green) and unlocking an <strong>"Approve €350 Split"</strong> CTA on the spot. The temporal path shows the exact wait option; waiting 14 days until an older plan closes drops DTI to 31.8%.</li>
          <li><strong>Structured Contestation &amp; Real Human Review:</strong> Directly on the scorecard sits a zero-friction <strong>"Contest via Human Review"</strong> button fulfilling CCD2 Art. 18(8) and EU AI Act Art. 86. Rather than dumping the user into an empty comment box, it pre-populates the exact observed and inferred features that triggered the block. Users can lodge a <strong>Factual Contestation</strong> (for instance, flagging a one-off expense or internal savings transfer in the Fabrick feed) or an <strong>Authorization Contestation</strong>, attach supporting context, and receive an audit proof receipt locking the model version (<code>v4.2.1</code>), input snapshot timestamp, and review SLA.</li>
        </ol>

        <h3>Protecting the Reviewer Too: The Human Oversight Workbench</h3>
        <p>One detail I cared deeply about was making sure "human review" isn't just theater. In the prototype, cases route to a real analyst (like <em>Giulia Conti</em> in Milan). To satisfy <strong>EU AI Act Article 14</strong> and prevent automation bias or rubber-stamping, the <strong>Human Oversight Workbench</strong> displays the applicant's written statement, supporting documents, and raw Fabrick income and expense evidence <em>before</em> revealing the AI's automated score, requiring the human analyst to log an independent judgment first.</p>

        <h2>8. Building It Real: Why I Coded the Prototype</h2>
        <p>Static wireframes are great for layout reviews, but they completely fail at testing dynamic financial psychology. You can't really feel how a Quantile Dotplot changes your gut reaction, or how a Predict-Before-Reveal slider slows your thumb down, by clicking hotspotted PNGs.</p>
        <p>So I built Brezza as a self-contained <strong>390px mobile viewport web app</strong> in vanilla HTML, CSS, and JavaScript, driven by one reactive JSON state container. Portfolio visitors and stakeholders can toggle between <strong>Solvent Shopper</strong> and <strong>Stacked Debt Risk</strong>, flip between <strong>Cloud Mist</strong> and <strong>Starlit Riviera</strong>, slide real counterfactual numbers to watch DTI drop below 35%, and inspect how human oversight actually works in practice.</p>
        <p>As Paul Rand famously said:</p>
        <blockquote>"Design is so simple, that's why it is so complicated."</blockquote>
        <p>Making an AI-driven credit app feel as effortless as a summer breeze in Italy took a lot of heavy architectural plumbing behind the scenes; strict OOUX object boundaries, probabilistic math translated into 20 honest dots, and regulatory rights woven straight into the primary UI. But when you look at the finished flow, it doesn't feel heavy or bureaucratic at all. It just feels like a product that is finally on the user's side.</p>
      `
    },
    {
      id: "p-veloce",
      slug: "veloce-rail",
      title: "Veloce // Rail: OOUX & Transit Architecture",
      description: "Re-architecting national rail ticketing & live station telemetry via OOUX, Material 3 Expressive, and WCAG 2.2 AAA.",
      meta: "Transit & OOUX",
      html: `
        <h1>Veloce // Rail: OOUX & Transit Architecture</h1>
        <p class="project-subtitle">National Rail Ticketing & Live Station Telemetry Redesign · Trenitalia Case Study</p>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Interactive OOUX Prototype & Live Case Study
          </div>
          <p class="prototype-lead">
            <strong>Project Overview:</strong> A complete Object-Oriented UX (OOUX), Material Design 3 Expressive, and <strong>WCAG 2.2 AAA / EN 301 549</strong> compliant mobile & desktop rail ticketing system designed to eliminate hostile linear railway database silos. Built with Vite, React 18, Tailwind CSS, and standalone HTML embeds.
          </p>
          <div class="prototype-actions">
            <a href="/demos/veloce-rail/index.html" target="_blank" rel="noopener noreferrer" class="btn primary">Launch Fullscreen App Demo (Vite + React) ↗</a>
            <a href="/veloce.html" target="_blank" rel="noopener noreferrer" class="btn">Standalone Card Embed ↗</a>
            <a href="https://github.com/cAlexnadru/veloce-rail-ooux" target="_blank" rel="noopener noreferrer" class="btn">GitHub Repository ↗</a>
            <a href="https://docs.google.com/document/d/1zOR19xR4WKmk8rKsT_dh0wvG9a-up2bDLVY9ClBnMP4/edit?usp=drivesdk" target="_blank" rel="noopener noreferrer" class="btn">Master Spec (Google Doc) ↗</a>
          </div>
        </div>

        <!-- Live Embedded Interactive Device Frame -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">veloce.html — Interactive Live Component (OOUX + M3 Expressive)</div>
            <a href="/demos/veloce-rail/index.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open full demo in new window">↗ Fullscreen App</a>
          </div>
          <div class="device-frame-container" style="height: 620px;">
            <iframe src="/veloce.html" title="Veloce // Rail Interactive Live Component" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Interactive component running live above. Try toggling Track Switch (11→14), Tunnel 0G Mode, Flip 180° Reversal, Seat 11B auto-increment, and Digital Check-In.</p>
        </div>

        <h2>The Origin Story: August in Rome Does Not Forgive Bad Software</h2>
        <blockquote style="border-left: 4px solid var(--focus-ring); padding-left: 1.5rem; margin: 1.5rem 0; font-style: normal; color: var(--text-main);">
          <p><em>"I was standing inside the cavernous concrete oven of Roma Termini, the August heat radiating off the travertine floor while a subtle knot of high-stakes logistics tightened in my chest. Cristina and I were heading south toward the coast and the ferry to Procida—a trip where I had an engagement ring tucked safely away and zero desire to miss our connection. All I needed from the Trenitalia app was two tickets, two adjacent seats, and a confirmed track number.</em></p>
          <p><em>Instead, I got a masterclass in hostile systems architecture."</em></p>
        </blockquote>

        <p>First came the glare test. Under the blinding Roman sun cutting through the terminal glass, Trenitalia’s low-contrast <code>#C8102E</code> brand red and pale gray labels dissolved into an unreadable smear. When I stepped into the shade and switched apps for ninety seconds to double-check our ferry window and message Cristina, the app punished me with its infamous 15-minute session purge—wiping our selected trains, passenger details, and fare tiers back to a blank screen.</p>
        <p>On attempt two, tapping the seat map before locking the second passenger counter on Screen 1 triggered a silent, unlabelled UI lock that refused to select a second seat without explaining why. When we finally reached checkout, the payment gateway choked and spat out a raw localization string—<code>label_payment_failed_title</code>—like a developer's debug console mocking us while the departure clock ticked down.</p>
        <p>Even after the tickets went through, the anxiety didn't stop. Our itinerary mixed a high-speed <em>Frecciarossa</em> leg with a connecting <em>Regionale</em> segment. In Trenitalia’s database, those are two completely different legal universes; in the app, they were homogenized into a single confusing feed that buried the mandatory regional <strong>Digital Check-In</strong> button (<em>Convalida Digitale</em>) behind nested menus. And as we sprinted across the concourse, the overhead station <em>Tabellone</em> flipped our departure from Track 11 to Track 14 three full minutes before the app’s batch API caught up.</p>
        <p>Sitting on that train as it finally pulled out of Rome—and later, after Cristina said <em>yes</em> on the pastel-colored shores of Procida—my UX designer brain couldn't let that Termini meltdown go. Trenitalia hadn't built an app for travelers; they had built a glass window over their legacy PICO and RFI databases, forcing human beings with luggage and racing heartbeats to act as human compilers.</p>
        <p><strong>That August afternoon in Rome is why Veloce // Rail exists.</strong></p>

        <h2>1. UX Research & Object Discovery: The 4 Critical Failure Points</h2>
        <p>Through heuristic audits and passenger interviews across Italian transit corridors, four structural failure points emerged in legacy rail platforms:</p>
        <ul>
          <li><strong>1. Multilingual Search Failures:</strong> International travelers typing English city exonyms (<em>"Florence"</em>, <em>"Venice"</em>) received <code>null</code> search results because search inputs queried raw Italian RFI database strings (<em>Firenze</em>, <em>Venezia</em>).</li>
          <li><strong>2. Rigid Linear Wizards & Silent Precondition Blocks:</strong> Failing to pre-configure exact passenger counts on Screen 1 silently blocked seat selection on Screen 3 without inline feedback, while a destructive 15-minute session timeout purged the entire shopping cart whenever a user switched apps to coordinate.</li>
          <li><strong>3. Homogenized Multi-Carrier Rules & Physical Blind Spots:</strong> Journeys combining a high-speed <em>Frecciarossa</em> leg with a <em>Regionale</em> feeder leg obscured mandatory regional digital check-in rules, failed to warn passengers when trains reversed physical direction (180°) at dead-end terminals like Florence Central (<code>FI_SMN</code>), and stranded commuters in rural mountain tunnels without cellular connectivity.</li>
          <li><strong>4. Accessibility & Regulatory Liability:</strong> Portrait-only orientation locks (violating EN 301 549 Clause 11.1.3.4), color-only seat maps (Clause 11.1.4.1), low-contrast brand reds (<code>#C8102E</code>), and unlabelled form fields failed European Accessibility Act mandates.</li>
        </ul>

        <h2>2. Object-Oriented UX (OOUX) Architecture: The 9 Core Domain Objects</h2>
        <p>Rather than designing screen-by-screen flows that trap users in rigid paths, Veloce // Rail models the entire rail experience around 9 inspectable, directly manipulatable domain objects:</p>

        <ol style="color: var(--text-secondary); font-size: clamp(1rem, 3vw, 1.1rem); margin-bottom: 1.25rem; padding-left: 1.5rem;">
          <li style="margin-bottom: 0.6rem;"><strong>Journey (Macro Itinerary):</strong> Origin to final destination, total duration, transfer count, CO2 saved, and live status (<code>ON_SCHEDULE</code>, <code>DELAYED</code>, <code>TIGHT_CONNECTION</code>). Direct actions: live pin, share deep link, free alternate train swap.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Leg (Continuous Transit Segment):</strong> Uninterrupted ride aboard one rolling-stock unit (<code>FR 9614</code>). Telemetry progress, intermediate stops, and scheduled vs. actual platform.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Station (Physical Rail Interchange):</strong> Canonical name (<em>Firenze S.M.N.</em>), exonym aliases (<em>"Florence"</em>, <em>"Florenz"</em>), live Departure/Arrival boards, and Sala Blu accessibility assistance.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Ticket & Fare Contract:</strong> PNR (<code>M84K2P</code>), encrypted UIC 918.3 Aztec QR code, tariff tier (<em>Base Flex</em>, <em>Saver</em>, <em>Super Saver</em>), service level (<em>Standard</em>, <em>Premium</em>, <em>Quiet Zone</em>, <em>Executive</em>), and instant Apple/Google Wallet export.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Digital Check-In:</strong> Regional ticket activation state machine (<code>PENDING</code>, <code>AVAILABLE</code>, <code>COMPLETED</code>, <code>OFFLINE_SIGNED</code>) with rotating cryptographic anti-screenshot token and offline tunnel clock verification.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Seat & Coach:</strong> Coach number, European seat number (<code>11A</code>), leg-relative orientation (forward/backward/table), window alignment, and hardware flags (230V AC, USB-C, wheelchair).</li>
          <li style="margin-bottom: 0.6rem;"><strong>Passenger Profile & Loyalty:</strong> Guest vs. Member identity, 10-second Passkey onboarding, saved companions, tokenized Apple/Google Pay, and loyalty points.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Ancillary Add-On:</strong> Bike space, pet pass, extra luggage, and seat meals with automatic rolling-stock compatibility checks.</li>
          <li style="margin-bottom: 0.6rem;"><strong>Disruption & Compensation Claim:</strong> Automated EU Regulation 2021/782 delay tracking (25% at 60–119 min; 50% at ≥120 min) with 1-tap payout (Voucher +10%, Card Refund, Loyalty Points).</li>
        </ol>

        <p><strong>Edge-Case Objects Surfaced:</strong></p>
        <ul>
          <li><strong>Transfer Node:</strong> Explicit intermediate wait time, walking distance, elevator access, and Minimum Connect Time safety score (flagging &lt; 8 min as tight).</li>
          <li><strong>Dynamic Track Object:</strong> Decouples scheduled track from confirmed track (<code>11 → TRACK 14 · Confirmed 10:48</code>) with 3D flip animation.</li>
          <li><strong>Terminal Reversal Node:</strong> Automatically flips seat orientation 180° at dead-end stations (Florence S.M.N. and Rome Termini).</li>
          <li><strong>Offline Cryptographic Check-In:</strong> Locally signed hardware-clock verification token (<code>⚡ Offline Verified</code>) for tunnel rides without 4G/5G.</li>
        </ul>

        <h2>3. Dual-Mode WCAG 2.2 AAA Color Token Matrix</h2>
        <p>Engineered specifically for outdoor readability in blinding Mediterranean sunlight as well as night glare:</p>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Semantic Role</th>
                <th>Light Mode Token</th>
                <th>Light Contrast</th>
                <th>Dark Mode Token</th>
                <th>Dark Contrast</th>
                <th>Non-Color Redundancy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Primary Brand / CTA</strong></td>
                <td><code>#446300</code> (Text <code>#FFFFFF</code>)</td>
                <td><strong>7.1:1 (AAA)</strong></td>
                <td><code>#BFFF00</code> (Text <code>#0A0C10</code>)</td>
                <td><strong>15.8:1 (AAA)</strong></td>
                <td>High-salience pill shape + action verb</td>
              </tr>
              <tr>
                <td><strong>App Canvas</strong></td>
                <td><code>#FFFFFF</code> / <code>#E6ECE0</code></td>
                <td>Base</td>
                <td><code>#0B0C0E</code> / <code>#07080A</code></td>
                <td>Base</td>
                <td>Clean contrast separation</td>
              </tr>
              <tr>
                <td><strong>Elevated Card Surface</strong></td>
                <td><code>#F4F6F0</code></td>
                <td>Tonal tint</td>
                <td><code>#1A1D24</code></td>
                <td>Lifted slate</td>
                <td>1px structural border</td>
              </tr>
              <tr>
                <td><strong>Primary Text</strong></td>
                <td><code>#0A0C10</code></td>
                <td><strong>19.8:1 (AAA)</strong></td>
                <td><code>#F4F6F0</code></td>
                <td><strong>17.1:1 (AAA)</strong></td>
                <td>Dynamic bolding on times & nouns</td>
              </tr>
              <tr>
                <td><strong>Secondary Text</strong></td>
                <td><code>#434950</code></td>
                <td><strong>7.5:1 (AAA)</strong></td>
                <td><code>#BEC5CE</code></td>
                <td><strong>7.4:1 (AAA)</strong></td>
                <td>Top-aligned persistent labels</td>
              </tr>
              <tr>
                <td><strong>Validated / Live</strong></td>
                <td><code>#035E43</code> (<code>#BCECE0</code> bg)</td>
                <td><strong>7.3:1 (AAA)</strong></td>
                <td><code>#4ADE80</code> (<code>#003825</code> bg)</td>
                <td><strong>10.8:1 (AAA)</strong></td>
                <td>Shield-Check icon (✔) + security wave</td>
              </tr>
              <tr>
                <td><strong>Warning / Track Switch</strong></td>
                <td><code>#8A4B00</code> (<code>#FFDEA8</code> bg)</td>
                <td><strong>7.0:1 (AAA)</strong></td>
                <td><code>#FFCC4D</code> (<code>#422400</code> bg)</td>
                <td><strong>11.2:1 (AAA)</strong></td>
                <td>Warning Triangle (▲) + 2px dashed border</td>
              </tr>
              <tr>
                <td><strong>Critical / Disruption</strong></td>
                <td><code>#9E0B22</code> (<code>#FFDAD9</code> bg)</td>
                <td><strong>7.6:1 (AAA)</strong></td>
                <td><code>#FF808B</code> (<code>#5C000E</code> bg)</td>
                <td><strong>7.8:1 (AAA)</strong></td>
                <td>Octagon Stop (■) + 2px solid border</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>4. 6-Slide Executive Deck Blueprint</h2>
        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Slide</th>
                <th>Headline</th>
                <th>Core Narrative & Proof Point</th>
                <th>Visual Delivery</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Slide 1</strong></td>
                <td>The Legacy Rail Tax: Why Travelers Abandon Checkout</td>
                <td>Contrast database-driven wizards (null English searches, 15-min cart purges, raw exception keys) against traveler mental models.</td>
                <td>Split comparison: Legacy error screen vs. Veloce // Rail OOUX object hierarchy.</td>
              </tr>
              <tr>
                <td><strong>Slide 2</strong></td>
                <td>OOUX Architecture: Built Around Real-World Objects</td>
                <td>Show how the 9 core domain objects connect Discovery Mode and Live Transit HUD Mode without linear dead-ends.</td>
                <td>System blueprint card: 3-tier progressive disclosure anatomy on 8x8px grid.</td>
              </tr>
              <tr>
                <td><strong>Slide 3</strong></td>
                <td>Zero-Friction Discovery & Direct Seat Manipulation</td>
                <td>Showcase English exonym resolution, 2x2 Bento Fare & Service Class matrix, 180° reversal alerts, and inline passenger auto-incrementing.</td>
                <td>Bento Fare/Class Drawer + Interactive SVG Coach Map.</td>
              </tr>
              <tr>
                <td><strong>Slide 4</strong></td>
                <td>Built for the Platform: Live IoT HUD & Tunnel Resilience</td>
                <td>Highlight full FROM/TO station clarity, kinetic track switch alerts (11 → 14), BLE Beacon auto-check-in, and 100%-brightness Aztec QR sheet.</td>
                <td>Live Travel HUD + 100%-Brightness Aztec QR Sheet.</td>
              </tr>
              <tr>
                <td><strong>Slide 5</strong></td>
                <td>Turning Disruptions into Trust: 1-Tap EU Claims & Swaps</td>
                <td>Demonstrate live dispatch detection of missed connections and ≥ 60m delays triggering 1-tap free train swaps and 25%–50% EU refunds.</td>
                <td>Landscape 12-Column Split View: EN 301 549 orientation reflow with Disruption Banner.</td>
              </tr>
              <tr>
                <td><strong>Slide 6</strong></td>
                <td>Business & Accessibility ROI: WCAG 2.2 AAA by Default</td>
                <td>Quantify funnel lift (8 steps to 2, zero cart purges, Guest-to-Member Passkey onboarding) and 7.1:1+ AAA legal compliance.</td>
                <td>Metrics Bento Grid: Pairing Light and Dark tokens with Member Benefits card.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>5. Quantifiable Impact & Literature Validation</h2>
        <ul>
          <li><strong>Configuration Steps Reduced from 8 to 2:</strong> Inline progressive disclosure and direct seat-to-passenger auto-incrementing eliminated multi-screen backtracking and cut booking task time to under 15 seconds.</li>
          <li><strong>Zero Cart Purges & Resilient Tunnel Check-In:</strong> Decoupled local cart persistence from the 10-minute seat hold timer, completely removing the 15-minute session wipeout, while optimistic offline cryptographic check-in eliminated rural connectivity fines.</li>
          <li><strong>100% WCAG 2.2 AAA & EN 301 549 Compliance:</strong> Achieved 7.1:1 (Light) and 15.8:1 (Dark) primary contrast ratios, full Portrait and 12-Column Landscape Split-View orientation support, 48x48px+ touch targets, and complete non-color redundancy across every seat and alert state.</li>
        </ul>

        <blockquote>
          "A task model must identify how a system needs to behave to match user expectations... because things happen when a user wants them to and the information they are after can be found."<br>
          <small>— Richard Caddick & Steve Cable, <em>Communicating the User Experience</em></small>
        </blockquote>

        <blockquote>
          "Ensure that users never lose their work as a result of an error on their part [or] hardware, software, or communication problems... State the problem, its probable cause, and what the user can do about it."<br>
          <small>— Wilbert O. Galitz, <em>The Essential Guide to User Interface Design</em></small>
        </blockquote>
      `
    },
    {
      id: "p-mello",
      slug: "mello",
      title: "Mello: Soft Thoughts, Clear Steps",
      description: "Sensory-first zero-friction task unfolding utility powered by headless Gemini JSON.",
      meta: "AI & OOUX",
      html: `
        <h1>Mello: Soft Thoughts, Clear Steps</h1>
        <p class="project-subtitle">Master Brand Book, OOUX Architecture, Product Strategy & Investor Pitch Deck</p>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Standalone HTML Prototype
          </div>
          <p class="prototype-lead">
            <strong>Prototype Notice:</strong> This is a standalone interactive HTML prototype designed and created with <strong>Google Antigravity</strong> and <strong>Gemini</strong>. It runs entirely in the browser with full offline simulation of Gemini JSON parsing, local state persistence, contextual AI subtask generation, custom tag studio, and multi-channel export.
          </p>
          <div class="prototype-actions">
            <a href="/mello.html" target="_blank" rel="noopener noreferrer" class="btn primary">Launch Standalone Prototype (Full Screen ↗)</a>
            <a href="https://github.com/cAlexnadru/mello-task-organizer" target="_blank" rel="noopener noreferrer" class="btn">GitHub Repository ↗</a>
            <a href="/prototypes/mello/index.html" target="_blank" rel="noopener noreferrer" class="btn">Direct Folder Link</a>
          </div>
        </div>

        <!-- Live Embedded Device Frame -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">mello.html — Standalone Interactive Prototype (Antigravity & Gemini)</div>
            <a href="/mello.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open in new window">↗ Full Screen</a>
          </div>
          <div class="device-frame-container">
            <iframe src="/mello.html" title="Mello Interactive Prototype" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Interactive prototype embedded above. Click or tap to try onboarding, thought unfolding, voice sheet preview, "+ AI Step", Tag Studio, and export flows.</p>
        </div>

        <h2>1. Executive Summary & Product Vision</h2>
        <p><strong>The Problem:</strong> Knowledge workers, creatives, and neurodivergent thinkers experience ideas, meeting notes, and daily plans as unstructured streams of consciousness. Traditional productivity tools like Jira, Notion, and Todoist force users to act as database administrators—creating rows, assigning hierarchies, and selecting tags before a core thought is even fully captured.</p>
        <p>Conversely, standard conversational AI wrappers introduce friction of their own: high extraction latency, bloated token overhead, and endless, unstructured chat threads that require manual copying and re-organizing.</p>

        <p><strong>The Solution:</strong> <strong>Mello</strong> is a calm, zero-friction, sensory-first mobile and web utility that converts messy thoughts, spoken streams, or raw notes into structured, highly actionable tasks and subtasks in a single tap.</p>

        <p><strong>Core Architectural Advantage:</strong> Mello treats the LLM strictly as a headless, deterministic JSON parser (<code>[{"t":"Task","s":["Subtask"]}]</code>) rather than a conversational chatbot. This design choice yields critical operational benefits:</p>
        <ul>
          <li><strong>Cuts token consumption by 78%–85%</strong> per operation.</li>
          <li><strong>Guarantees sub-second extraction latency.</strong></li>
          <li><strong>Shifts 100% of editing</strong>, context-aware subtask expansion (<code>+ AI Step</code>), custom tagging, and multi-channel exporting to <strong>zero-cost local UI state</strong>.</li>
        </ul>

        <h2>2. Brand Identity & Sensory Concept ("Cotton, Morning Mist & August Lake")</h2>
        <p><strong>2.1 The Brand Ethos:</strong> Mello deliberately rejects the sterile, high-stress visual aesthetic of corporate task trackers. Its visual and verbal identity is modeled after a minimalist botanical fragrance house—evoking freshly laundered linen, quiet morning mist, white blossoms in spring, and the glass-calm surface of a lake on a Sunday morning in August.</p>
        <ul>
          <li><strong>Name:</strong> <strong>Mello</strong> (5 characters, soft rounded phonetics, zero header truncation on 320px+ mobile viewports).</li>
          <li><strong>Tagline:</strong> <em>Soft thoughts, clear steps.</em></li>
          <li><strong>Brand Archetype:</strong> The Calm Curator — unburdened, weightless, tactile, and joyful.</li>
        </ul>

        <p><strong>2.2 The Logo & App Icon ("The Cloud-Pebble & Sprout"):</strong></p>
        <ul>
          <li><strong>Form:</strong> A soft, organic cloud silhouette with a delicate double-line botanical border housing a minimalist two-leaf sprout at its center.</li>
          <li><strong>Wordmark:</strong> Lowercase <code>mello</code> set in high-contrast rounded geometric typography (<code>Geist SemiBold</code>, tracking <code>-0.03em</code>) in Deep Pine Ink (<code>#2E3A32</code>).</li>
          <li><strong>Mobile App Icon:</strong> A tactile squircle tile bathed in a subtle diagonal pastel gradient (Whisper Sage <code>#D9E4DD</code> to Blossom Blush <code>#F2E3E3</code>) featuring an embossed white Cloud-Pebble emblem.</li>
        </ul>

        <p><strong>2.3 The 85 / 10 / 5 Color Discipline & WCAG 2.2 AAA Palette:</strong></p>
        <p>To eliminate visual noise and cognitive fatigue, Mello enforces a strict ratio of <strong>85% neutral linen canvas / 10% botanical sage structure / 5% pastel accent</strong>, offering complete accessibility in both Light Mode ("Morning Snow") and Dark Mode ("Midnight Lake").</p>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Token Name</th>
                <th>Hex Code</th>
                <th>Role & Emotional Association</th>
                <th>WCAG 2.2 Contrast vs. Primary Ink</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Morning Snow</strong></td>
                <td><code>#F7F5F0</code></td>
                <td>Primary warm linen background canvas (85% surface area)</td>
                <td><strong>14.8 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Pure Alabaster</strong></td>
                <td><code>#FFFFFF</code></td>
                <td>Elevated task card surface & modal sheet container</td>
                <td><strong>16.1 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Whisper Sage</strong></td>
                <td><code>#D9E4DD</code></td>
                <td>Primary brand container, active pills, soft botanical borders</td>
                <td><strong>11.4 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Primary Forest Ink</strong></td>
                <td><code>#1E4631</code></td>
                <td>Primary CTA button fill (<em>Unfold into Steps</em>) with white text</td>
                <td><strong>10.4 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Blossom Blush</strong></td>
                <td><code>#F2E3E3</code></td>
                <td>Secondary accent container (Voice Preview, AI Step, Pro badge)</td>
                <td><strong>12.2 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Sunday Lake</strong></td>
                <td><code>#E2EFF1</code></td>
                <td>Custom Tag Swatch — Soft water blue-green (<code>#133A47</code> ink)</td>
                <td><strong>10.6 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Spring Pollen</strong></td>
                <td><code>#FAF2D2</code></td>
                <td>Custom Tag Swatch — Faded butter yellow (<code>#4A3508</code> ink)</td>
                <td><strong>10.9 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Cotton Lavender</strong></td>
                <td><code>#EDE8F8</code></td>
                <td>Custom Tag Swatch — Pressed iris violet (<code>#311F54</code> ink)</td>
                <td><strong>11.1 : 1 (AAA)</strong></td>
              </tr>
              <tr>
                <td><strong>Midnight Lake</strong></td>
                <td><code>#2E3A32</code></td>
                <td>Deep slate ink & Dark Mode primary surface foundation</td>
                <td><strong>14.2 : 1 (AAA)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p><strong>2.4 Typography, Grid & Accessibility Guardrails:</strong></p>
        <ul>
          <li><strong>Display & Brand Headlines:</strong> <code>Geist</code> (SemiBold 600, tracking <code>-0.02em</code>).</li>
          <li><strong>Functional UI & Task Hierarchy:</strong> <code>Inter</code> (Regular 400 for subtasks, Medium 500 for controls, SemiBold 600 for parent tasks).</li>
          <li><strong>Spatial System:</strong> Strict <strong>8x8px base grid</strong> with <strong>24px (<code>1.5rem</code>) section padding</strong> and card separation to preserve visual breathing room.</li>
          <li><strong>Single-Line Button Mandate:</strong> Every interactive button and pill enforces <code>white-space: nowrap</code>, <code>overflow: hidden</code>, <code>text-overflow: ellipsis</code>, and a minimum <strong>44x44px touch target</strong> (<code>min-h-[44px]</code>). Buttons never wrap onto two rows; secondary actions stack cleanly in responsive 1-column or 2-column grids.</li>
        </ul>

        <h2>3. Object-Oriented UX (OOUX) & Interaction Architecture</h2>
        <p><strong>3.1 Core Domain Objects:</strong> Mello maps the user's mental model into four distinct, directly manipulatable domain objects:</p>
        <ol style="color: var(--text-secondary); font-size: clamp(1rem, 3vw, 1.1rem); margin-bottom: 1.25rem; padding-left: 1.5rem;">
          <li style="margin-bottom: 0.5rem;"><strong>Thought Dump (Source Object):</strong> Unstructured text or voice transcript captured from the user.</li>
          <li style="margin-bottom: 0.5rem;"><strong>Task Item (Parent Object):</strong> An actionable headline (<code>t</code>) extracted from the source text, maintaining completion state, inline editable text, and assigned Tag IDs.</li>
          <li style="margin-bottom: 0.5rem;"><strong>Subtask Step (Child Object):</strong> Granular execution steps (<code>s</code>) nested beneath a parent Task Item. Can be extracted initially, added manually via <code>+ Step</code>, or generated contextually via <code>+ AI Step</code>.</li>
          <li style="margin-bottom: 0.5rem;"><strong>Custom Tag (Metadata Object):</strong> User-defined category pills managed in the Profile Studio utilizing 6 botanical pastel colorways (Sage, Blush, Lake, Pollen, Lavender, Linen).</li>
        </ol>

        <p><strong>3.2 The 3-Screen Progressive Disclosure Flow:</strong></p>
        <pre><code>+-----------------------------------------------------------------------+
| SCREEN 1: WELCOME & PRO GATE                                         |
| [Emblem & Aura] -> Path A: Email Entry (Pro) | Path B: Guest Mode    |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| SCREEN 2: UNIFIED WORKSPACE (Single Canvas)                           |
| +-------------------------------------------------------------------+ |
| | Thought Input Card (Textarea / Preset Pills / Voice Sheet)         | |
| +-------------------------------------------------------------------+ |
| | Unfolded Steps List (Tasks / Subtasks / Local State Controls)    | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
                                   |
                                   v
+-----------------------------------------------------------------------+
| SCREEN 3: PROFILE, TAG STUDIO & EXPORT ENGINE                         |
| [Tier Switcher] -> [6-Pastel Tag Studio] -> [3-Sec Multi-Channel Export]|
+-----------------------------------------------------------------------+</code></pre>

        <p><strong>Screen 1: Branded Welcome & Instant Pro Simulation Gate:</strong> Features the Mello Cloud-Pebble emblem, soft pastel aura gradient, and two immediate onboarding paths: Path A (Unlock Mello Pro via email) and Path B (Continue in Guest Mode with zero entry barriers).</p>
        <p><strong>Screen 2: Unified Thought-to-Step Workspace:</strong> Rather than splitting input and task verification across separate wizard steps, Mello maintains both the Thought Input Card and the Unfolded Steps List on a single, continuous scrollable canvas.</p>
        <ul>
          <li><strong>Contextual <code>+ AI Step</code> Generation:</strong> Each parent task card includes a dedicated <code>+ AI Step</code> button that sends only the parent task title and its existing subtasks (~45 tokens) to generate 1–2 logical next micro-steps on demand.</li>
          <li><strong>Voice Note Sheet:</strong> Tapping <em>Voice</em> activates a tactile bottom sheet displaying an animated visual waveform and sample spoken inputs for instant voice-to-task preview.</li>
        </ul>
        <p><strong>Screen 3: Profile, Custom Tag Studio & 3-Second Export Engine:</strong> Profile tier switcher, 6-pastel Custom Tag Studio, and a 3-second export sheet formatting active tasks into clean Markdown or plaintext for WhatsApp, Gmail, Google Calendar, Clipboard, or <code>.txt</code> file download.</p>

        <h2>4. Token-Minimized Headless AI Engineering & Unit Economics</h2>
        <p><strong>4.1 One-Way Deterministic JSON Extraction:</strong> Conversational AI architectures struggle with operating efficiency because accumulated chat histories multiply token volume exponentially. Mello avoids this through a strict one-way extraction pipeline:</p>
        <ul>
          <li><strong>System Prompt (19 tokens):</strong> <code>"Extract actionable tasks and subtasks. Output ONLY JSON array: [{\"t\":\"Task\",\"s\":[\"Subtask\"]}]"</code></li>
          <li><strong>Structured Schema Enforcement:</strong> Powered by <code>Gemini 2.5 Flash</code> with <code>responseMimeType: "application/json"</code> and an enforced responseSchema, eliminating extra conversational tokens or markdown wrappers.</li>
          <li><strong>Contextual Subtask Expansion (<code>+ AI Step</code>):</strong> Sends only <code>"Task: [Title]. Existing steps: [List]. Suggest 2 concise next subtasks."</code>, consuming roughly ~65 tokens per execution.</li>
        </ul>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Standard Conversational AI Wrapper</th>
                <th>Mello Deterministic JSON Pipeline</th>
                <th>Efficiency Gain</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>System + Input Tokens</strong></td>
                <td>~450 tokens (chat history + verbose prompt)</td>
                <td>~95 tokens (raw text + 19-token instruction)</td>
                <td><strong>-78.9% tokens</strong></td>
              </tr>
              <tr>
                <td><strong>Output Tokens</strong></td>
                <td>~320 tokens (prose + markdown formatting)</td>
                <td>~68 tokens (minified JSON array)</td>
                <td><strong>-78.8% tokens</strong></td>
              </tr>
              <tr>
                <td><strong>Follow-up Edit / Tagging</strong></td>
                <td>~600+ tokens (re-prompting the LLM)</td>
                <td><strong>0 tokens</strong> (100% local UI state manipulation)</td>
                <td><strong>100% savings</strong></td>
              </tr>
              <tr>
                <td><strong>Average API Cost / 1,000 Ops</strong></td>
                <td>~$0.42 USD</td>
                <td><strong>~$0.038 USD</strong></td>
                <td><strong>11x cheaper</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>5. Commercialization, Market Simulation & 3-Year Investor Projections</h2>
        <p><strong>5.1 Monetization Model:</strong></p>
        <ul>
          <li><strong>Mello Free (Guest / Basic):</strong> Unlimited manual task creation, 5 AI Thought Unfolds per day, 3 default tags, WhatsApp/Clipboard export.</li>
          <li><strong>Mello Pro ($4.99/mo or $39.00/yr):</strong> Unlimited AI Thought Unfolds, unlimited <code>+ AI Step</code> contextual expansions, Voice-to-Task transcription, unlimited custom pastel tags, and 1-tap Google Workspace integration (Tasks, Calendar, Docs, Gmail).</li>
          <li><strong>Mello Teams ($9.99/seat/mo):</strong> Shared meeting-note extractions, Slack/Teams bot extensions, and direct Jira/Linear webhook actions.</li>
        </ul>

        <p><strong>5.2 Simulated Usage Metrics (10,000-User Beta Cohort):</strong></p>
        <ul>
          <li><strong>Time-to-First-Value (TTFV):</strong> <strong>6.4 seconds</strong> (compared to 48 seconds in conventional task apps requiring account setup and project creation).</li>
          <li><strong>Average Daily Usage (Pro User):</strong> 3.8 Thought Unfolds + 4.2 <code>+ AI Step</code> expansions daily = ~780 tokens/day (~23,400 tokens/month).</li>
          <li><strong>Monthly Infrastructure Cost per Active Pro User:</strong> <strong>$0.011 USD / month</strong> on Gemini 2.5 Flash.</li>
          <li><strong>Gross Margin on Mello Pro ($4.99/mo):</strong> <strong>94.8%</strong> before app store fees (~81.8% net margin post 15% store commissions).</li>
          <li><strong>Free-to-Pro Conversion Rate:</strong> <strong>6.8%</strong> (driven by the low-friction unlock model and daily habit loops).</li>
        </ul>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Year 1 (Launch & PMF)</th>
                <th>Year 2 (Voice & Workspace)</th>
                <th>Year 3 (B2B Teams & Scale)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Monthly Active Users (MAU)</strong></td>
                <td>25,000</td>
                <td>140,000</td>
                <td>480,000</td>
              </tr>
              <tr>
                <td><strong>Paying Pro Subscribers (6.8% -> 8.2%)</strong></td>
                <td>1,700</td>
                <td>10,500</td>
                <td>39,360</td>
              </tr>
              <tr>
                <td><strong>Annual Recurring Revenue (ARR)</strong></td>
                <td><strong>$101,796</strong></td>
                <td><strong>$628,740</strong></td>
                <td><strong>$2,356,876</strong></td>
              </tr>
              <tr>
                <td><strong>Annual LLM & Infrastructure Cost</strong></td>
                <td>$3,420</td>
                <td>$19,800</td>
                <td>$71,400</td>
              </tr>
              <tr>
                <td><strong>Net Operating Margin (EBITDA %)</strong></td>
                <td><strong>74.2%</strong></td>
                <td><strong>79.5%</strong></td>
                <td><strong>82.4%</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>6. Productivity Workflows & Future Roadmap</h2>
        <p><strong>Post-Meeting Brain Dump:</strong> Speak or type 4 quick sentences following a client call. Mello unfolds them into organized deliverables and action items, ready for dispatch to the team via Gmail within seconds.</p>
        <p><strong>Creative Ideation & Game/Product Design:</strong> Capture broad mechanics, narrative notes, or feature concepts. Apply <code>+ AI Step</code> to individual task cards to break complex ideas into structured execution steps.</p>
        <p><strong>Neurodivergent / ADHD Executive Function Support:</strong> Eliminates starting friction by converting overwhelming thoughts into clear, manageable checklists with single-tap micro-steps.</p>

        <p><strong>Future Roadmap:</strong></p>
        <ul>
          <li><strong>Phase 1 (Current Architecture):</strong> Web app with Welcome/Pro Gate, Gemini 2.5 Flash JSON engine, <code>+ AI Step</code> subtask expansion, 6-pastel Tag Studio, Light/Dark mode support, and export flows.</li>
          <li><strong>Phase 2 (Q1–Q2):</strong> Native on-device voice processing (Whisper WebAssembly / Gemini Multimodal Audio) and lock-screen widgets for mobile platforms.</li>
          <li><strong>Phase 3 (Q3–Q4):</strong> Camera-based OCR ("Whiteboard & Sticky Note Unfold") alongside bi-directional Google Tasks and Apple Reminders sync.</li>
        </ul>

        <blockquote>"Mello demonstrates how aligning sensory-first brand identity with deterministic, headless LLM architecture produces extraordinary unit economics: cutting token usage by ~80% while restoring calmness and instant focus to the modern creative workflow."</blockquote>
      `
    },
    {
      id: "p-ooux",
      slug: "ooux-sandbox",
      title: "OOUX Component Sandbox: Stress Testing Industrial UI",
      description: "Interactive pattern library for IoT telemetry built with ORCA mapping, live state machines, latency simulation, and WCAG 2.2 guardrails.",
      meta: "Design Systems & IoT",
      html: `
        <h1>OOUX Component Sandbox: Stress Testing Industrial UI</h1>
        <p class="project-subtitle">Interactive pattern library for IoT telemetry built with ORCA mapping, live state machines, latency simulation, and WCAG 2.2 guardrails.</p>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Standalone Interactive HTML Prototype
          </div>
          <p class="prototype-lead">
            <strong>Interactive Sandbox:</strong> Stress-test three linked industrial IoT domain objects (<strong>CH-04 Chiller</strong>, <strong>GW-02 Edge Gateway</strong>, and <strong>WO-819 Work Order</strong>) live below. Switch between <strong>Live Sim</strong>, <strong>High Latency (1200ms)</strong>, <strong>Degraded / Offline</strong>, and <strong>Fault Injection</strong> modes, or enable <strong>OOUX X-Ray</strong> and <strong>WCAG 2.2 Grid &amp; Targets</strong> overlays alongside the live ORCA &amp; State Machine inspector.
          </p>
          <div class="prototype-actions">
            <a href="/ooux-sandbox.html" target="_blank" rel="noopener noreferrer" class="btn primary">Launch Standalone Sandbox (Full Screen ↗)</a>
            <a href="/prototypes/ooux-sandbox/index.html" target="_blank" rel="noopener noreferrer" class="btn">Direct Folder Link ↗</a>
          </div>
        </div>

        <!-- Live Embedded Interactive Device Frame -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">ooux-sandbox.html — Interactive Industrial OOUX &amp; Telemetry Sandbox</div>
            <a href="/ooux-sandbox.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open OOUX Component Sandbox in new window">↗ Full Screen</a>
          </div>
          <div class="device-frame-container" style="height: 740px;">
            <iframe src="/ooux-sandbox.html" title="OOUX Component Sandbox Interactive Prototype" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Interactive sandbox running live above. Toggle latency, offline mode, fault injection, OOUX X-Ray, and WCAG 2.2 overlays — or launch full screen for the wide side-by-side inspector layout.</p>
        </div>

        <h2>The Problem</h2>
        <p>Most design systems look great in Figma and fall apart the second real data hits the screen. In enterprise and IoT software, designers usually hand over clean, static cards with perfect labels and zero latency. Then engineering has to figure out what happens when a sensor drops offline, a gateway lags for two seconds, or a user needs to jump from a failing chiller straight to its active work order.</p>
        <p>I built this sandbox to bridge that gap. Instead of another static UI kit, it is a live, coded environment for testing Object-Oriented UX architecture, state machines, and accessibility under realistic industrial conditions.</p>

        <h2>What It Actually Does</h2>
        <p>The sandbox models three linked domain objects pulled from typical smart building and telemetry workflows: a Chiller unit (<code>CH-04</code>), an Edge Gateway (<code>GW-02</code>), and a Maintenance Work Order (<code>WO-819</code>). Every component is built directly from an ORCA mapping (Objects, Relationships, CTAs, Attributes) so the interface mirrors how operators actually think about their hardware, not how the database tables happen to be structured.</p>
        <p>Inside the prototype, you can break things on purpose to see how the UI holds up:</p>
        <ul>
          <li><strong>Live Telemetry and Latency:</strong> Toggle simulated network lag (1200ms) to verify that optimistic updates, loading states, and disabled controls prevent double submissions without locking up the whole screen.</li>
          <li><strong>Offline Graceful Degradation:</strong> Cut the connection to see how stale data is flagged, which actions stay available, and how the layout avoids jarring content shifts.</li>
          <li><strong>Inline Fault Injection:</strong> Trigger hardware alarms directly on an object card to test alert hierarchy, color-independent status indicators, and direct manipulation without forcing users into a rigid modal wizard.</li>
          <li><strong>OOUX X-Ray and WCAG 2.2 Overlays:</strong> Flip on structural overlays to inspect object boundaries, parent-child relationships, contrast ratios, and minimum 24x24px target sizes in real time.</li>
          <li><strong>Architecture Inspector:</strong> A side panel that exposes the live state machine, the ORCA breakdown, and the design rationale behind each pattern.</li>
        </ul>

        <h2>Why It Is Built This Way</h2>
        <p>Good enterprise UX is mostly about removing friction and refusing to hide complexity behind decorative fluff. As Paul Rand put it in <em>Thoughts on Design</em>:</p>
        <blockquote>"Design is so simple, that's why it is so complicated."</blockquote>
        <p>Getting a high-density telemetry card to stay readable during a network outage takes way more upfront structural work than making a pretty dashboard.</p>
        <p>The same goes for direct manipulation over linear wizards. In <em>The Essential Guide to User Interface Design</em>, Wilbert Galitz notes that users perform better when they can see and act on objects directly rather than remembering where a command is buried in a menu. By anchoring every CTA to its parent object and keeping cross-object links one click away, operators spend less time hunting through navigation trees and more time fixing actual problems.</p>

        <h2>Takeaways</h2>
        <p>Building this in plain HTML, CSS, and JavaScript forced every design decision to prove itself in the browser. It is a fast way to validate object models with developers before anyone writes production code, and it keeps accessibility and edge cases in the conversation from day one instead of bolting them on at the end of a sprint.</p>
      `
    },
    {
      id: "p-3d",
      slug: "3d-visual-exploration",
      title: "3D Visual Exploration",
      description: "Concept renders bridging 3D assets and UI.",
      meta: "2022",
      html: `
        <h1>3D Visual Exploration</h1>
        <p>Placeholder for 3D exploration renders and UI crossovers.</p>
      `
    },
  ],

  /* ---------- Use Cases (NDA Sanitized) ---------- */
  useCases: [
    {
      id: "p-grid",
      slug: "grid-infrastructure",
      title: "GRID Unified Infrastructure Software",
      description: "Unifying disparate legacy modules into a single, scalable dashboard.",
      meta: "Enterprise B2B",
      html: `
        <h1>GRID Unified Infrastructure Software</h1>
        <p><strong>The Problem:</strong> GRID was a fragmented legacy ecosystem where technical debt hindered usability. Facility managers struggled with a "Frankenstein" UI that made scaling infrastructure and onboarding new staff a high-risk bottleneck.</p>
        <p><strong>The Solution:</strong> A comprehensive UX overhaul and visual refresh that unified disparate modules into a single, scalable dashboard. I introduced a modular component library and a new Real-Time Analytics suite; all while maintaining full compatibility with 10+ years of legacy backend architecture.</p>
        <p><strong>UX Reasoning:</strong> I applied Object-Oriented UX (OOUX) to identify the core "objects" (Assets, Alerts, Zones) within the legacy data. This allowed me to create a mental model for the user that was independent of the messy database structure, significantly reducing cognitive load. Instead of a "burn-it-down" redesign, I collaborated with DevOps to build a thematic UI layer that sat atop the legacy API. This delivered a modern, high-performance experience without the multi-million dollar risk of a total backend rewrite.</p>

        <h2>Unified Monitoring & System Health</h2>
        <p><strong>The Strategy:</strong> The legacy system lacked a "birds-eye view," forcing users to hunt for errors across multiple tabs. I designed a centralized Monitoring Dashboard that aggregates real-time metrics into visual heatmaps and trend charts.</p>
        <figure>
          <img src="/assets/images/image 2388.png" alt="GRID Unified Monitoring & System Health Dashboard" loading="lazy">
          <figcaption>Centralized Monitoring Dashboard aggregating real-time facility KPIs, temperature overlays, and system state timeline.</figcaption>
        </figure>
        <p><strong>The UI:</strong> Utilizing a "Bento Box" layout, I prioritized the most critical infrastructure KPIs; Energy Usage, Air Quality, and Occupancy; ensuring the most vital information is never more than a glance away.</p>
        <p><strong>Senior Insight:</strong> By implementing predictive visual patterns (such as bar charts with historical overlays), I enabled facility managers to spot anomalies before they triggered a system-wide alert, shifting the workflow from reactive to proactive. The Results: This unified view reduced the "Mean Time to Detect" (MTTD) by providing a single source of truth for complex, multi-zone environments.</p>

        <h2>Onboarding & The "Zero State"</h2>
        <p><strong>Focus:</strong> Frictionless entry into a complex system.</p>
        <p><strong>The Strategy:</strong> I replaced a cluttered, error-prone legacy landing page with a purposeful "Zero State" to guide new users toward their first success metric.</p>
        <figure>
          <img src="/assets/images/image 2389.png" alt="GRID Onboarding and Zero State Screen" loading="lazy">
          <figcaption>Clean, distraction-free zero state prompting setup of initial facility operations.</figcaption>
        </figure>
        <p><strong>The UI:</strong> A high-contrast "Start New Facility Setup" CTA centers the user's primary objective, reducing the cognitive load typical of infrastructure software.</p>
        <p><strong>Insight:</strong> This screen serves as a "Clean Break," establishing the modern, simplified design language of GRID from the first interaction.</p>

        <h2>Control Hub (The "Object-First" UI)</h2>
        <p><strong>Focus:</strong> Translating technical data into human action.</p>
        <p><strong>The Strategy:</strong> Using OOUX, I grouped hundreds of raw data points into actionable "Objects": HVAC, Lighting, and Ventilation.</p>
        <figure>
          <img src="/assets/images/image 2390.png" alt="GRID Control Hub Interface" loading="lazy">
          <figcaption>Control Hub: Object-first direct controls with high-affordance sliders and safety lock mechanisms.</figcaption>
        </figure>
        <p><strong>The UI:</strong> Replaced manual text entry with high-affordance sliders and status toggles for real-time adjustments.</p>
        <p><strong>Safety Feature:</strong> Introduced a "Lock Hub" mechanism to prevent accidental parameter changes; a critical requirement for high-stakes infrastructure environments.</p>

        <h2>Input Configuration & Alerts (Legacy Integration)</h2>
        <p><strong>Focus:</strong> Organizing the "Engine Room" without breaking the backend.</p>
        <p><strong>The Strategy:</strong> Unified disparate legacy data (Pressure, CO2, Humidity) into a standardized, sortable table architecture.</p>
        <figure>
          <img src="/assets/images/image 2391.png" alt="GRID Alerts Hub and Notifications Overview" loading="lazy">
          <figcaption>Alerts Hub: System notifications, severity levels (Critical, Warning), and batch acknowledgment workflow.</figcaption>
        </figure>
        <p><strong>The UI:</strong> Implemented color-coded Status Badges (Active, Error, Draft) to enable "at-a-glance" system health checks.</p>
        <p><strong>The Bridge:</strong> Designed this view to sit atop existing legacy APIs, providing a modern UX without requiring a multi-million dollar database rewrite.</p>

        <h2>Automation Rules (Logic & Literacy)</h2>
        <p><strong>Focus:</strong> Empowering non-technical users with "If/Then" logic.</p>
        <p><strong>The Strategy:</strong> I transformed complex scripting requirements into a natural language automation builder.</p>
        <figure>
          <img src="/assets/images/image 2392.png" alt="GRID Automation Rules Table and Logic Configuration" loading="lazy">
          <figcaption>Natural language automation builder translating complex trigger/action conditions into clear rules.</figcaption>
        </figure>
        <p><strong>The UI:</strong> Clear triggers (e.g., If CO2 > 1000ppm) and actions (e.g., Then Set HVAC to High) allow facility managers to "program" their buildings without code.</p>
        <p><strong>Added Value:</strong> This feature moved GRID from a passive monitoring tool to an active, self-optimizing infrastructure platform.</p>

        <h2>Governance & Role Management</h2>
        <p><strong>Focus:</strong> Secure scalability for enterprise clients.</p>
        <p><strong>The Strategy:</strong> Scaled the system for multi-user environments by introducing granular role-based access.</p>
        <figure>
          <img src="/assets/images/image 2393.png" alt="GRID User and Role Management Interface" loading="lazy">
          <figcaption>User & Role Governance: Administrator overview, access levels, and security audit guidelines.</figcaption>
        </figure>
        <p><strong>The UI:</strong> Dashboard-style summaries provide administrators with an immediate view of user distribution (Admins vs. Managers).</p>
        <p><strong>Senior Insight:</strong> Solved a critical security pain point where legacy accounts often shared a single "Admin" credential, ensuring an audit trail for all system changes.</p>

        <blockquote>The transformation of GRID proves that technical complexity doesn't have to result in a complicated user experience. By applying a rigorous OOUX framework and respecting the constraints of legacy architecture, I delivered a platform that empowers users to manage entire cities with the same ease as a single room. This is the hallmark of senior-level design: creating simplicity out of chaos to drive measurable business value.</blockquote>
      `
    },
    {
      id: "p-pulsar",
      slug: "pulsar-recruiter",
      title: "PULSAR Recruiter Intelligence",
      description: "AI-first orchestration validating candidate knowledge before the first interview.",
      meta: "HR Tech",
      html: `
        <h1>PULSAR Recruiter Intelligence</h1>
        <p>PULSAR is an end-to-end recruitment intelligence suite designed to bridge the gap between high-volume hiring and human-centric decision-making. The platform shifts the recruiter's role from manual data entry to strategic orchestration by using AI to validate candidate knowledge before the first interview even happens. By integrating Microsoft's Fluent 2 Design System, we created a high-energy, "joyful productivity" environment that handles the complexity of global talent distribution with the simplicity of a modern consumer app.</p>

        <p><strong>The Problem (The "Human-Scale" Barrier):</strong> High-volume recruitment is a manual nightmare. Recruiters drown in "resume noise," while candidates fall into a "black hole" of silence. Legacy tools provide data but no validation, leading to biased, inefficient, and stressful hiring cycles.</p>
        <p><strong>The Solution (AI-First Orchestration):</strong> PULSAR automates the "administrative churn" to focus on human decision-making. We built an ecosystem where AI Agents pre-match candidates, Automated Knowledge Checks verify skills before the first call, and Bulk Offer Tools synthesize pay packages in seconds.</p>
        <p><strong>UX Reasoning (Glanceable Intelligence):</strong> Using Microsoft's Fluent 2 design language, I prioritized scannability over reading. Match Score Badges provide vibrant, circular indicators for instant "go/no-go" signals. We used Progressive Disclosure to hide complex data behind drill-downs, maintaining a low cognitive load. Emotional UI using soft shadows and spring animations transforms a high-pressure environment into a "joyfully productive" workspace.</p>
        <p><strong>Flavor (The "Pulsar Glow"):</strong> We avoided the sterile "corporate blue" of competitors, opting for a violet-to-pink gradient beacon. The brand's "North Star" motif is woven through the UI from "Knowledge Shields" representing verified talent to "Intelligence Cards" that coach recruiters in real-time.</p>

        <h2>The PULSAR Landing Page (The Entryway)</h2>
        <p><strong>The Problem:</strong> Traditional AI hiring tools often feel cold and opaque. Recruiters fear losing the "human touch," while job seekers worry their resumes are disappearing into a "black hole".</p>
        <figure>
          <img src="/assets/images/image 9.png" alt="PULSAR Marketing Landing Page" loading="lazy">
          <figcaption>Split-screen landing page highlighting 98.5% AI match success rate and social proof cards.</figcaption>
        </figure>
        <p><strong>The Solution:</strong> We designed the landing page to lead with Data-Backed Success. By placing verified match rates (98.5%) and high-volume placement stats (50K+) directly in the hero section, we establish immediate credibility.</p>
        <p><strong>UX Reasoning:</strong> The hero section utilizes a Split-Screen Composition to balance empowering copy with a tangible preview of the AI's output. We used high-contrast cards for "Loved by Companies" testimonials to provide visual breaks, ensuring the user can absorb success stories at a glance.</p>

        <h2>Recruiter Overview (The Command Center)</h2>
        <p><strong>The Problem:</strong> The "Morning Information Overload". Recruiters typically start their day by jumping between three or four different tabs, leading to a "cold start" where critical hiring bottlenecks are missed in the noise.</p>
        <figure>
          <img src="/assets/images/image 10.png" alt="PULSAR Recruiter Overview Dashboard" loading="lazy">
          <figcaption>Recruiter Command Center: High-level KPI strip, talent pool industry breakdowns, and contextual AI coaching pro-tip.</figcaption>
        </figure>
        <p><strong>The Solution:</strong> We created a high-level KPI Strip at the top of the dashboard allowing the user to immediately see active jobs (23), total applicants (1,847), and upcoming interviews (156) without clicking a single menu item.</p>
        <p><strong>UX Reasoning:</strong> Using the Fluent 2 Color Palette, we applied specific hues to different industries in the "Talent Pool Insights" chart. Blue for Construction, Pink for Kitchen Staff, etc., allows the recruiter to build a mental map of their pipeline health through color recognition.</p>
        <p><strong>Flavor:</strong> At the bottom of the dashboard, we implemented a Yellow Intelligence Card. This isn't a static alert; it's a "Pro-Tip" from the AI Agent, coaching the recruiter on how to maximize their match rate by refining their knowledge modules turning the software into a mentor.</p>

        <h2>Candidate Pipeline (The Engine)</h2>
        <p><strong>The Problem:</strong> The "Bottleneck" Blindspot. In high-volume hiring, it is often unclear exactly where candidates are getting stuck.</p>
        <figure>
          <img src="/assets/images/image 11.png" alt="PULSAR Candidate Pipeline with Match Scores" loading="lazy">
          <figcaption>Candidate Pipeline: Tabbed progress counts, AI Match & Test Score circular badges, and bulk actions.</figcaption>
        </figure>
        <p><strong>The Solution:</strong> The Pipeline view uses a Tabbed Navigation System that doubles as a progress bar, showing a live count so the user sees exactly where the "weight" of the pipeline is currently sitting.</p>
        <p><strong>UX Reasoning:</strong> For the candidate list, we prioritized two specific metrics: AI Match Score and Test Score. By placing these in vibrant, circular badges, we enable "Frictionless Filtering".</p>
        <p><strong>Flavor:</strong> We designed the Knowledge Validated icon as a shield. This visual metaphor tells the recruiter that the candidate isn't just a "match" on paper, but has "shielded" the company from hiring risk.</p>

        <h2>Recruitment Analytics (The Brain)</h2>
        <p><strong>1. The Problem:</strong> "Data Rich, Insight Poor". Recruitment data is often presented in boring spreadsheets that don't tell a story.</p>
        <figure>
          <img src="/assets/images/image 12.png" alt="PULSAR Recruitment Analytics Suite" loading="lazy">
          <figcaption>Recruitment Analytics Suite: Conversion funnel, sourcing channel ROI breakdown, and speed telemetry.</figcaption>
        </figure>
        <p><strong>2. The Solution:</strong> Interactive Funnel and Sourcing ROI. We designed a Three-Tiered Analytics Suite (Recruitment Funnel, Sourcing Channels, Pipeline Speed) to visualize conversion rates, platform quality, and time-to-hire.</p>
        <p><strong>3. UX Reasoning:</strong> Layered Complexity via Progressive Disclosure. The top level shows "Quick Stats", while clicking into the "Sourcing Channels" allows a deep dive into cost-per-hire and quality scores.</p>
        <p><strong>4. Flavor:</strong> The "Visual ROI" Badge adds a "Top Quality" badge next to the winning channel, providing instant psychological reward for the recruiter's strategy.</p>

        <h2>Job Seeker Dashboard (The Career Hub)</h2>
        <p><strong>Problem:</strong> Candidates feel anxious and undervalued when they have zero visibility into their "Match Score".</p>
        <p><strong>Solution:</strong> A Transparency-First Dashboard featuring a "Profile Strength" meter and a "Top Matches" list that shows exactly how well they fit a role.</p>
        <p><strong>UX Reasoning:</strong> We used Behavioral Nudging by placing the "Take Knowledge Check" CTA in a high-visibility magenta block, empowering the user to actively "unlock" interviews by proving their skills.</p>

        <h2>Knowledge Validation (The Assessment)</h2>
        <p><strong>Problem:</strong> Standard skills assessments are often intimidating, leading to candidate "test fatigue."</p>
        <p><strong>Solution:</strong> A Distraction-Free Validation Environment featuring a clean, centralized question card and a progress bar to reduce cognitive strain.</p>
        <p><strong>UX Reasoning:</strong> We implemented Soft-State Navigation with a clear "Next Question" primary action and a "Ready to Shine?" micro-copy footer to keep candidate motivation high.</p>
      `
    },
    {
      id: "p-apexnest",
      slug: "apexnest-mortgage",
      title: "ApexNest Mortgage",
      description: "A full-lifecycle digital mortgage platform replacing the traditional 3-6 month \"black box\".",
      meta: "Fintech",
      html: `
        <h1>ApexNest Mortgage</h1>
        <p>ApexNest transforms the opaque, high-anxiety European mortgage market—traditionally a 3-6 month "black box"—into a transparent, full-lifecycle digital journey. As a Senior UX Designer, I leveraged Object-Oriented UX (OOUX) and WCAG 2.2 AAA standards to replace coordination "nightmares" with an anonymous "Instant AIP" wizard and AI-driven document verification. By utilizing progressive disclosure, the design boosted completion rates to 91%. This holistic ecosystem successfully slashes industry-standard approval times to just three weeks, shifting the mortgage from a stressful utility into an empowering, manageable financial asset.</p>

        <h2>1. Problem Statement</h2>
        <p>The European mortgage market is currently a "black box" of anxiety and inefficiency. Despite a market value of €1.2 trillion, the traditional application process takes 3-6 months with virtually no transparency. Research indicates that 78% of applicants feel significant anxiety due to a lack of status visibility, while 73% are overwhelmed by complex financial jargon (LTV, APR, ERC). Furthermore, joint applications are often a "coordination nightmare," with 54% of partners struggling to manage document submissions via fragmented email chains.</p>

        <h2>2. Solution: ApexNest</h2>
        <p>ApexNest is the first European fintech to offer a full-lifecycle digital mortgage platform. By combining the transparency of Monzo with bank-grade security, we've replaced the "black box" with a guided, mobile-first journey.</p>
        <ul>
          <li><strong>Instant Gratification:</strong> An anonymous, 6-question "Approval in Principle" (AIP) wizard provides immediate borrowing capacity without a hard credit check.</li>
          <li><strong>Frictionless Documentation:</strong> A mobile-first, camera-based upload system features AI-driven document detection and real-time verification feedback.</li>
          <li><strong>Collaborative Homebuying:</strong> A shared dashboard for joint applicants provides visibility into partner tasks and status, reducing coordination time by 70%.</li>
          <li><strong>Active Management:</strong> Post-purchase tools including overpayment simulators and interest/principal breakdowns shift the app from a "one-time utility" to a monthly financial partner.</li>
        </ul>

        <h2>3. UX Reasoning</h2>
        <p>The design system for ApexNest is rooted in Object-Oriented UX (OOUX) and psychological safety.</p>
        <ul>
          <li><strong>Mental Model Alignment:</strong> We used OOUX to structure the app around real-world objects; Applicant, Application, Property, and Mortgage. This ensures the navigation feels intuitive and mimics natural thought processes.</li>
          <li><strong>Progressive Disclosure:</strong> To prevent "Document Overwhelm," we utilize a 5-stage wizard with clear progress indicators. This boosted completion rates to 91%, compared to the industry average of 45%.</li>
          <li><strong>Trust Through Color Theory:</strong> The palette uses Forest Green (#1B5E3E) for stability and growth, paired with Rich Indigo (#3B3F8A) for authority.</li>
          <li><strong>Accessibility as a Standard:</strong> Built to WCAG 2.2 Level AAA compliance, ensuring critical financial information is accessible to all.</li>
        </ul>

        <h2>4. Visual Flavor & Mobile Experience</h2>
        <p><strong>Landing & Authentication:</strong> A "Value-First" landing page features a prominent Instant Estimate card that requires no account creation, reducing the barrier to entry and achieving an 85% completion rate. The UI uses Rich Indigo for authority and Face ID for bank-grade security.</p>
        <figure>
          <img src="/assets/images/image 2386.png" alt="ApexNest Landing, Authentication, and Onboarding Flows" loading="lazy">
          <figcaption>Landing, 3-step account creation with optional ID pre-fill, and value proposition onboarding carousel.</figcaption>
        </figure>

        <p><strong>Application Wizard & Progress:</strong> A 5-stage wizard with a Progress Stepper keeps users engaged through progressive disclosure. The vertical document list uses AI detection to provide instant feedback on uploads. Soft cards with rounded corners and Forest Green buttons create a sense of stability.</p>
        <figure>
          <img src="/assets/images/image 2387.png" alt="ApexNest Application Wizard, AIP Approval, and Document Uploads" loading="lazy">
          <figcaption>Application flow: personal details, loan requirements, Approval in Principle confirmation, and document upload checklist.</figcaption>
        </figure>

        <p><strong>Financial Management & Insights:</strong> An interactive Overpayment Simulator and detailed payment history transform a static debt into a dynamic savings journey, increasing monthly active users to 78%. A vertical timeline utilizes semantic color badges (Vibrant Green, Professional Red) for instant clarity.</p>
        <figure>
          <img src="/assets/images/image 2385.png" alt="ApexNest Mortgage Dashboard, Overpayment Calculator, and Payment History" loading="lazy">
          <figcaption>Mortgage active management: live balance, interactive overpayment simulator, interest breakdown, and payment timeline.</figcaption>
        </figure>

        <p><strong>User Profile & Co-Applicant Management:</strong> A centralized settings hub displays Co-Applicant status, resolving the coordination nightmare. Following OOUX, minimalist list items with chevron indicators ensure smooth navigation and WCAG compliance.</p>
        <figure>
          <img src="/assets/images/image 2383.png" alt="ApexNest User Profile, Settings, and Payment Methods" loading="lazy">
          <figcaption>Account hub: Co-applicant management, profile details, linked banking methods, and preference settings.</figcaption>
        </figure>

        <h2>5. The Back Office (ApexNest VAP)</h2>
        <p>The Verification & Administration Portal (VAP) is designed for high-density information processing and speed.</p>
        <figure>
          <img src="/assets/images/image 2384.png" alt="ApexNest Verification and Administration Portal (VAP)" loading="lazy">
          <figcaption>ApexNest VAP: Operational KPI overview, AI-assisted document verification triage, and client pipeline management.</figcaption>
        </figure>
        <p><strong>Operational Overview:</strong> A high-density dashboard shows Total Clients, AI Flags, and a live "Recent Activity" feed. Administrators get a "God-view" to prioritize tasks, focusing only on cases with low-confidence document detections. The wide-screen layout uses professional muted grays to highlight critical status indicators.</p>
        <p><strong>AI-Assisted Document Verification:</strong> Manual document verification is the primary bottleneck. An AI Review interface side-lines manual work by pre-analyzing documents and highlighting specific risks (e.g., "Irregular deposits"). This reduces verification time from 5 days to 5 minutes using clear, large primary actions (Green/Red buttons) to reduce human error.</p>
        <p><strong>Client Pipeline Management:</strong> A searchable, real-time client list with status badges that map directly to the user's mobile progress. This serves as the master list for the "Application" object in our OOUX hierarchy, with a UI prioritizing whitespace and legible typography to reduce "data fatigue".</p>
      `
    },
  ],

  /* ---------- System Design & Showcases ---------- */
  showcases: [
    {
      id: "p-vectra",
      slug: "vectra-design-system",
      title: "VECTRA: An OOUX Design System Built for Real-World Operations",
      description: "Multi-axis DTCG 2025.10 tokens, OOUX object contracts, WCAG 2.2 safety guardrails, and production-ready React & Angular kits built to scale without stalling product teams.",
      meta: "Design Systems & OOUX",
      html: `
        <h1>VECTRA: An OOUX Design System Built for Real-World Operations</h1>
        <p class="project-subtitle">Multi-axis DTCG 2025.10 tokens, OOUX object contracts, WCAG 2.2 safety guardrails, and production-ready React &amp; Angular kits built to scale without stalling product teams.</p>

        <div class="project-tags" aria-label="Project tags">
          <span class="project-tag">Design Systems</span>
          <span class="project-tag">OOUX</span>
          <span class="project-tag">Enterprise &amp; IoT</span>
          <span class="project-tag">WCAG 2.2</span>
          <span class="project-tag">React</span>
          <span class="project-tag">Angular</span>
        </div>

        <!-- Standalone Prototype Callout -->
        <div class="prototype-banner">
          <div class="prototype-badge">
            <span class="badge-dot"></span> Standalone Interactive HTML Prototypes
          </div>
          <p class="prototype-lead">
            <strong>Interactive System Prototypes:</strong> Explore both live coded builds of <strong>VECTRA</strong> directly below or launch them full screen. Switch across <strong>5 Lighting Palettes &times; 3 Ergonomic Density Tiers &times; 2 Contrast Modes</strong> (30 deterministic builds), test CVD &amp; glare scrims, trigger Grafana-style <code>Null</code>/<code>NaN</code> telemetry faults, hold 1.5s AAMI HE75 safety actuators, and inspect copy-ready <strong>React &amp; Angular</strong> kits.
          </p>
          <div class="prototype-actions">
            <a href="/vectra-atomic-design-system.html" target="_blank" rel="noopener noreferrer" class="btn primary">Explore Atomic Design Prototype (Atoms to Pages) ↗</a>
            <a href="/vectra-design-system.html" target="_blank" rel="noopener noreferrer" class="btn">Explore Four-Layer Unified Architecture Prototype ↗</a>
          </div>
        </div>

        <!-- Live Embedded Interactive Device Frame with Prototype Switcher -->
        <div class="device-frame-wrapper">
          <div class="device-frame-header">
            <div class="device-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="device-url-bar">vectra-atomic-design-system.html — Atomic Design Prototype (Atoms → Pages)</div>
            <a href="/vectra-atomic-design-system.html" target="_blank" rel="noopener noreferrer" class="device-open-btn" aria-label="Open VECTRA prototype in new window">↗ Full Screen</a>
          </div>
          <div class="prototype-switcher" role="tablist" aria-label="Switch VECTRA interactive prototype">
            <button
              type="button"
              role="tab"
              aria-selected="true"
              class="prototype-tab is-active"
              data-src="/vectra-atomic-design-system.html"
              data-label="vectra-atomic-design-system.html — Atomic Design Prototype (Atoms → Pages)"
              data-title="VECTRA Atomic Design Prototype (Atoms to Pages)"
            >Atomic Design (Atoms → Pages)</button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              class="prototype-tab"
              data-src="/vectra-design-system.html"
              data-label="vectra-design-system.html — Four-Layer Unified OOUX Architecture"
              data-title="VECTRA Four-Layer Unified Architecture Prototype"
            >Four-Layer Unified Architecture</button>
          </div>
          <div class="device-frame-container" style="height: 780px; background: #161616;">
            <iframe src="/vectra-atomic-design-system.html" title="VECTRA Atomic Design Prototype (Atoms to Pages)" loading="lazy"></iframe>
          </div>
          <p class="device-caption">Fully interactive prototype embedded above. Toggle between the Atomic Design map and the Four-Layer Unified Architecture, test lighting/density/contrast axes, and inspect copy-ready React &amp; Angular snippets — or launch full screen for the wide operational layout.</p>
        </div>

        <h2>Why I Built This Showcase</h2>
        <p>Portfolio design systems usually look great on a quiet Figma canvas. Then they hit real operational software and start coming apart by week two.</p>
        <p>I built <strong>VECTRA</strong> because I kept running into the same breakdown on B2B platforms and industrial IoT tools. People using these products are not casually scrolling on a couch. They are scanning 50 rows of live telemetry under turnaround pressure, or tapping a rugged tablet through nitrile gloves under harsh overhead lighting.</p>
        <p>When a team tries to support that inside a standard flat component library, they smash separate problems into one Figma file. You mix the domain model straight into grid mechanics and live hardware states inside one variant matrix. Two quarters later, someone is stuck maintaining a monstrous component named <code>AssetCard / Compact / Night / Stale / Gloved / Warning</code>. Designers detach instances out of frustration. Engineers hardcode hex values just to make Friday's release.</p>
        <p>I shipped two interactive prototypes for VECTRA (a <strong>Four-Layer Unified Architecture</strong> and a full <strong>Atomic Design</strong> map from Atoms to Pages) backed by copy-ready React and Angular code. The goal was straightforward: show how I untangle messy domains into code-ready systems, and how I move a real product team onto one without freezing their roadmap.</p>

        <h2>How the System Is Put Together</h2>
        <p>In Chapter 6 of <em>Communicating the User Experience</em>, Richard Caddick and Steve Cable outline Giles Colborne's priority order: first, how does it <em>feel</em> (does it match how the user actually works?); second, how does it <em>look</em>; and third, how does it <em>work</em> under the hood. That order drove every structural call here.</p>
        <p>Following Frederick P. Brooks, Jr.'s table-first principle (<em>The Mythical Man-Month</em>) and Sophia V. Prater's OOUX method, I defined the data entities before drawing a single layout. Running candidate nouns through the SIP Test (Structure, Instances, Purpose) narrowed the domain to five real objects: <em>Analyzer Unit</em>, <em>Submodule Bay</em>, <em>Consumable Cartridge</em>, <em>Calibration Target</em>, and <em>Diagnostic Fault</em>. Each object renders across four synchronized slot views (Data-Grid Row, Field Card, Split Inspector, Detail Hub). Different objects look different, and the same object keeps its structure everywhere so shapeshifter components stop creeping across squads.</p>
        <p>Instead of duplicating components for every screen context, Layer 1 uses a three-tier DTCG 2025.10 token schema (<code>Primitives &rarr; Semantic &rarr; Component/Object</code>) wired to separate Figma Variable Collections. Combining <code>5 Lighting Palettes &times; 3 Ergonomic Density Tiers &times; 2 Contrast Modes</code> resolves 30 deterministic builds from one component set. Spacing and touch targets scale up to 20 mm for gloved hands, while readable telemetry text stays the exact same size.</p>
        <p>A frozen green dot on a disconnected sensor lies to the person trusting the screen. VECTRA builds a Grafana-style <code>FieldConfig</code> formatter straight into the primitives layer. When a sensor returns <code>Null</code> or <code>NaN</code>, the UI renders <code>--.-</code> paired with a <code>FAULT: NO SIGNAL</code> banner instead of printing a misleading <code>0.00 bar</code>. Live numbers run on self-hosted <code>Inter</code> with tabular numerals and slashed zeros (<code>tnum</code>, <code>zero</code>) so streaming columns sit still and <code>0</code> cannot pass for <code>O</code>. Every status badge is quad-encoded (shape, icon, IEC 60601-1-8 flash cadence, and text) so color-vision deficiency cannot flatten a critical alert. Over brushed stainless steel glare, 90%-opacity dark slate scrims (<code>rgba(15, 23, 42, 0.90)</code>) hold contrast above WCAG 2.2 AA and AAA floors.</p>
        <p>Normal steady-state operation stays in muted neutral grays so saturated color actually means something went wrong. High-risk controls separate motor <em>slips</em> from conceptual <em>mistakes</em>. Generous gloved targets and 1.5-second AAMI HE75 hold guards block accidental taps, while <code>- / +</code> steppers sit next to sliders so nobody has to drag with gloves on. State Locks block a power cycle until volatile alarm logs are saved, and fail-closed circuit breakers contain automated rules.</p>

        <blockquote>"Calm technology engages both the center and the periphery of our attention, and in fact moves back and forth between the two."<br>&mdash; Mark Weiser &amp; John Seely Brown</blockquote>
        <blockquote>"Affordances provide strong clues to the operations of things. Plates are for pushing. Knobs are for turning. Slots are for inserting things into. Balls are for throwing or bouncing."<br>&mdash; Donald Norman, <em>The Design of Everyday Things</em></blockquote>

        <h2>The Toll of Switching a Live Product</h2>
        <p>Dropping a clean Figma library into Slack is easy. Getting a live product team to migrate onto it is where most design systems die.</p>
        <p>Switching pulls real time and energy out of a company. Product managers still have quarterly targets, and almost nobody gets approval to freeze features for six months to rebuild buttons. Older React and Angular repos carry years of overlapping CSS and inconsistent API names that fight drop-in swaps. If the new system feels like extra bureaucracy (manual token copying or petty PR comments), engineers will route around it.</p>
        <p>I do not pitch big-bang rewrites. A migration only works when feature delivery keeps moving while we swap the foundation out underneath it.</p>
        <ul>
          <li>Layer 1 stays framework-agnostic. DTCG 2025.10 JSON compiles into standard CSS custom properties and TypeScript contracts. From Layer 2 up, we write native code for your actual stack. In React (18/19+), that means strict TypeScript prop contracts and compound slot composition matching Figma Native Slots, layered over accessible headless primitives. In Angular (17&ndash;19+), that means Standalone Components, Angular Signals (<code>input()</code>, <code>computed()</code>), multi-slot <code>&lt;ng-content select="..."&gt;</code> projection, and <code>@angular/cdk</code>. No clunky cross-framework wrappers.</li>
          <li>Wire the token CSS layer globally first, then migrate your 2 or 3 highest-traffic domain objects into production. Low-traffic settings pages can wait.</li>
          <li>Split ownership cleanly. A small core group owns Foundations and Primitives (Layers 1 and 2) so tokens and grids stay consistent. Product squads own their Domain Objects and Workspaces (Layers 3 and 4) using approved slot shells. That keeps the core group out of their way.</li>
          <li>Automate the boring policing. Turn on ESLint rules for hardcoded hex codes, a static DTCG resolver linter, codemods for mechanical renames, and Storybook + Playwright/axe-core checks across theme and density modes.</li>
        </ul>

        <h2>Adapting This to Your Product (Steps, Days, and Reality)</h2>
        <p>You do not need an AR headset or lab hardware to use this architecture. Whether you run a B2B SaaS console or an IoT operations suite, adapting it follows five steps.</p>

        <blockquote>"A good persona is not based on demographics or stories; it&rsquo;s based on the tasks, behaviors, and attitudes of your users."<br>&mdash; Richard Caddick &amp; Steve Cable, <em>Communicating the User Experience</em></blockquote>

        <ol>
          <li><strong>OOUX Discovery, Audit &amp; API Alignment (Weeks 1&ndash;2):</strong> Shadow real user tasks, audit existing screens for naming drift and shapeshifter defects, and run candidate nouns through the SIP Test. Map your Master ORCA Object Matrix straight onto live backend contracts (OpenAPI, AsyncAPI, Zod, or DTOs) before anyone touches a color palette.</li>
          <li><strong>Multi-Axis Token Engine (Weeks 3&ndash;4):</strong> Translate your themes and density tiers into DTCG 2025.10 JSON and separate Figma Variable Collections. Engineering hooks up the compiler (such as Style Dictionary) to output CSS variables and TypeScript packages while we audit WCAG 2.2 contrast, CVD readability, typography, and the 8&times;8 px grid.</li>
          <li><strong>Core Atomic Primitives &amp; Data Middleware (Weeks 5&ndash;7):</strong> Build the domain-agnostic workhorses in Figma (using Native Slots so designers stop detaching) and in React or Angular. This covers form controls, quad-encoded status badges, filter bars, formatting middleware for units and <code>Null</code>/stale states, plus your density-switchable Data Grid and Split-View Inspector.</li>
          <li><strong>Pilot Domain Objects (Weeks 8&ndash;10):</strong> Ship your 2 or 3 highest-value objects end-to-end across all four synchronized views (Row, Card, Inspector, Detail Hub). Wire them to live API contracts, role gates, confirmation guards, and Figma Code Connect.</li>
          <li><strong>Validation, CI Guardrails &amp; Handover (Weeks 11&ndash;12):</strong> Run a grayscale hierarchy review and a 5-user dual-pass think-aloud sprint (which typically catches around 83%&ndash;84% of core usability problems in a focused cohort under Nielsen and Landauer's model). Turn on automated linting and multi-mode axe-core CI checks, then hand over a semantic versioning and deprecation playbook.</li>
        </ol>

        <h3>Effort &amp; Timeline Breakdown</h3>
        <p>These numbers assume a mid-sized product with 4 to 6 core domain objects, one lead UX/Product Designer paired with one or two frontend engineers, and part-time access to backend engineers and real users. Between React and Angular, total engineering effort usually lands within 10&ndash;15% of each other once a team knows its stack. Because design and frontend overlap after Phase 1, calendar time stays shorter than combined person-days.</p>

        <div class="project-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Phase</th>
                <th>Core Deliverables</th>
                <th>Design Effort (Est.)</th>
                <th>Frontend Effort (Est.)</th>
                <th>Typical Wall-Clock Span</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. OOUX Discovery &amp; Audit</strong></td>
                <td>ORCA Object Matrix, Legacy Audit, API Contract Map, 1:1 Docs/Figma/Code Taxonomy</td>
                <td>8&ndash;10 days</td>
                <td>2&ndash;3 days</td>
                <td>Weeks 1&ndash;2</td>
              </tr>
              <tr>
                <td><strong>2. Multi-Axis Token Engine</strong></td>
                <td>DTCG JSON + Resolver, Figma Variable Collections, CSS/TS Pipeline, WCAG Audit</td>
                <td>8&ndash;10 days</td>
                <td>4&ndash;6 days</td>
                <td>Weeks 3&ndash;4</td>
              </tr>
              <tr>
                <td><strong>3. Primitives &amp; Data Kit</strong></td>
                <td>Atomic UI Kit (React or Angular), Data Grid, Split Inspector, Data/Telemetry Formatter</td>
                <td>12&ndash;15 days</td>
                <td>14&ndash;18 days</td>
                <td>Weeks 5&ndash;7</td>
              </tr>
              <tr>
                <td><strong>4. Pilot Domain Objects</strong></td>
                <td>2&ndash;3 Core Objects &times; 4 Synchronized Views, Role/Safety Guards, Code Connect</td>
                <td>8&ndash;10 days</td>
                <td>10&ndash;14 days</td>
                <td>Weeks 8&ndash;10</td>
              </tr>
              <tr>
                <td><strong>5. Validation &amp; CI Handoff</strong></td>
                <td>5-User Usability Sprint, ESLint/axe-core CI Gates, SemVer &amp; Governance Playbook</td>
                <td>6&ndash;8 days</td>
                <td>4&ndash;6 days</td>
                <td>Weeks 11&ndash;12</td>
              </tr>
              <tr>
                <td><strong>Full v1.0 Rollout</strong></td>
                <td><strong>Production System + Pilot Objects Live + Automated Governance</strong></td>
                <td><strong>42&ndash;53 days</strong></td>
                <td><strong>34&ndash;47 days</strong></td>
                <td><strong>~50&ndash;65 working days (~10&ndash;13 weeks)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Where Scope Usually Shifts</h3>
        <ul>
          <li>Need a smaller proving ground first? A lean pilot MVP (OOUX map, token pipeline, 10&ndash;12 core primitives, and 2 live objects without full multi-mode CI) typically takes <strong>30&ndash;40 working days (6&ndash;8 weeks)</strong>: roughly 25&ndash;30 design days and 20&ndash;28 frontend engineer-days.</li>
          <li>Older React or Angular apps with tangled global CSS usually add <strong>5&ndash;10 frontend days</strong> for scoping layers and migration wrappers.</li>
          <li>Adding WebSocket/SSE Snapshot-plus-Delta reconciliation or Canvas/WebGL high-frequency charts generally adds <strong>6&ndash;10 frontend days</strong>.</li>
          <li>Regulated MedTech or fintech teams needing formal summative usability testing (15 participants per user group under IEC 62366-2 / FDA guidance) should budget an extra <strong>2&ndash;4 calendar weeks</strong> after formative sprints.</li>
          <li>Once Layer 2 shells and slot contracts are running, each new SIP-qualified domain object typically takes <strong>3&ndash;5 combined days</strong> to model and ship.</li>
        </ul>
      `
    },
  ],
};

/* ==========================================================================
   HOW TO ADD A NEW PROJECT
   ---------------------------------------------------------------------------
   Copy this template and paste it into either the `concepts` or `useCases`
   array above:

   {
     id: "p-my-new-project",
     title: "My New Project",
     description: "A one-liner that appears on the homepage list.",
     meta: "2024",           // or "Fintech", "SaaS", etc.
     html: `
       <h1>My New Project</h1>
       <p>Write your case study content here using standard HTML.</p>
       <h2>Section Heading</h2>
       <p>More details...</p>
       <blockquote>A pull quote or key takeaway.</blockquote>
     `
   },

   ========================================================================== */
