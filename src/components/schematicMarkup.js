export const STATIC_SCHEMATIC_MARKUP = String.raw`<svg id="schematic-svg" viewBox="0 0 1220 710" class="w-full min-w-[960px] h-auto select-none block" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <!-- Forward & Reverse Arrowhead Markers for each branch -->
                <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
                </marker>
                <marker id="arrow-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                </marker>
                <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
                </marker>
                <marker id="arrow-violet" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
                </marker>
                <marker id="arrow-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" />
                </marker>
              </defs>

              <!-- Section Zone Backgrounds -->
              <rect x="16" y="16" width="640" height="515" rx="12" fill="rgba(56, 189, 248, 0.03)" stroke="#1e293b" stroke-dasharray="5 5" />
              <text x="30" y="38" fill="#64748b" font-family="JetBrains Mono" font-size="11" font-weight="600">ANALOG PID CONTROLLER (INDEPENDENT PARALLEL TOPOLOGY — TL074)</text>

              <rect x="672" y="16" width="532" height="515" rx="12" fill="rgba(52, 211, 153, 0.03)" stroke="#1e293b" stroke-dasharray="5 5" />
              <text id="svg-plant-zone-title" x="688" y="38" fill="#64748b" font-family="JetBrains Mono" font-size="11" font-weight="600">ANALOG PLANT REALIZATION G(s)</text>

              <!-- ========================================================= -->
              <!-- STAGE 0: REFERENCE INPUT V_ref                            -->
              <!-- ========================================================= -->
              <g id="stage-ref" class="stage-group" data-stage="ref">
                <rect class="stage-box" x="26" y="220" width="84" height="76" rx="8" fill="#0f172a" stroke="#34d399" stroke-width="1.6" />
                <text x="68" y="240" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">V_ref</text>
                <polyline points="42,268 50,268 50,251 66,251 66,268 82,268 82,251 94,251" fill="none" stroke="#34d399" stroke-width="1.8" />
                <text id="svg-vref-label" x="68" y="286" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="9.5">Step 2.0V</text>
              </g>

              <!-- Wire from V_ref to U2:B -->
              <path id="wire-ref" d="M 110 256 L 146 256" stroke="#34d399" stroke-width="2.2" class="current-wire flow-forward" marker-end="url(#arrow-green)" />
              <text id="curr-lbl-ref" x="128" y="248" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="8.5">+I_ref</text>

              <!-- ========================================================= -->
              <!-- STAGE 1: U2:B ERROR INVERTING SUMMER                      -->
              <!-- ========================================================= -->
              <g id="stage-u2b" class="stage-group" data-stage="u2b">
                <rect class="stage-box" x="150" y="185" width="136" height="165" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
                <text x="218" y="203" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono" font-size="11" font-weight="700">U2:B (Error)</text>
                <text x="218" y="216" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9">TL074 Pins 5,6,7</text>

                <!-- Feedback Resistor Rf = 10k -->
                <line x1="174" y1="260" x2="174" y2="229" stroke="#94a3b8" stroke-width="1.5" />
                <rect x="194" y="223" width="44" height="12" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="174" y1="229" x2="194" y2="229" stroke="#94a3b8" stroke-width="1.5" />
                <line x1="238" y1="229" x2="266" y2="229" stroke="#94a3b8" stroke-width="1.5" />
                <line x1="266" y1="229" x2="266" y2="275" stroke="#94a3b8" stroke-width="1.5" />
                <text x="216" y="244" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono" font-size="9">Rf=10k</text>

                <!-- Input Resistors -->
                <rect x="155" y="254" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#34d399" stroke-width="1.2" />
                <text x="166" y="250" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="8.5">10k</text>

                <rect x="155" y="287" width="22" height="8" rx="1.5" fill="#1e293b" stroke="#fb7185" stroke-width="1.2" />
                <text x="166" y="283" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono" font-size="8.5">10k</text>

                <!-- Summing node -->
                <circle cx="182" cy="260" r="2.5" fill="#e2e8f0" />
                <line x1="177" y1="291" x2="182" y2="291" stroke="#fb7185" stroke-width="1.4" />
                <line x1="182" y1="291" x2="182" y2="260" stroke="#e2e8f0" stroke-width="1.4" />
                <line x1="182" y1="260" x2="198" y2="260" stroke="#e2e8f0" stroke-width="1.5" />

                <!-- Op-Amp Triangle U2:B -->
                <polygon points="198,250 198,300 250,275" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8" />
                <text x="205" y="264" fill="#f87171" font-family="JetBrains Mono" font-size="11" font-weight="700">-</text>
                <text x="205" y="293" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">+</text>
                <text x="193" y="257" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">6</text>
                <text x="193" y="293" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">5</text>
                <text x="255" y="271" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">7</text>

                <!-- Non-inverting GND resistor 10k -->
                <line x1="198" y1="289" x2="190" y2="289" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="190" y1="289" x2="190" y2="305" stroke="#94a3b8" stroke-width="1.3" />
                <rect x="186" y="305" width="8" height="18" rx="1.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="190" y1="323" x2="190" y2="333" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="182" y1="333" x2="198" y2="333" stroke="#94a3b8" stroke-width="1.5" />
                <text x="242" y="339" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono" font-size="9">V_err = -(R - Y)</text>
              </g>

              <!-- Split Bus from U2:B Pin 7 to P (Top), I (Middle), D (Bottom) -->
              <circle cx="304" cy="275" r="3.5" fill="#34d399" />
              <line x1="250" y1="275" x2="286" y2="275" stroke="#34d399" stroke-width="2.2" />
              <line id="wire-err-trunk" x1="286" y1="275" x2="304" y2="275" stroke="#34d399" stroke-width="2.2" class="current-wire flow-forward" />

              <!-- Branch Feed Wires -->
              <polyline id="wire-in-p" points="304,275 304,115 330,115" fill="none" stroke="#38bdf8" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-cyan)" />
              <line id="wire-in-i" x1="304" y1="275" x2="330" y2="275" stroke="#fbbf24" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-amber)" />
              <polyline id="wire-in-d" points="304,275 304,442 330,442" fill="none" stroke="#a78bfa" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-violet)" />

              <!-- ========================================================= -->
              <!-- STAGE 2A (TOP): U2:C PROPORTIONAL (P) CONTROLLER          -->
              <!-- ========================================================= -->
              <g id="stage-u2c" class="stage-group" data-stage="u2c">
                <rect class="stage-box" x="334" y="48" width="150" height="140" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6" />
                <text x="409" y="65" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono" font-size="11" font-weight="700">U2:C (P-Stage)</text>
                <text x="409" y="77" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9">TL074 Pins 8,9,10</text>

                <!-- Feedback Resistor Rp -->
                <line x1="370" y1="115" x2="370" y2="90" stroke="#38bdf8" stroke-width="1.5" />
                <line x1="370" y1="90" x2="384" y2="90" stroke="#38bdf8" stroke-width="1.5" />
                <rect x="384" y="84" width="48" height="12" rx="2" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.4" />
                <line x1="432" y1="90" x2="458" y2="90" stroke="#38bdf8" stroke-width="1.5" />
                <line x1="458" y1="90" x2="458" y2="128" stroke="#38bdf8" stroke-width="1.5" />
                <text id="svg-rp-val" x="408" y="107" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono" font-size="9.5" font-weight="700">Rp=36.0k</text>

                <!-- Input Resistor Rin = 10k -->
                <rect x="341" y="111" width="24" height="8" rx="1.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3" />
                <text x="353" y="106" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">10k</text>
                <line x1="365" y1="115" x2="386" y2="115" stroke="#38bdf8" stroke-width="1.5" />

                <!-- Op-Amp Triangle U2:C -->
                <polygon points="386,105 386,152 440,128" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8" />
                <text x="393" y="119" fill="#f87171" font-family="JetBrains Mono" font-size="11" font-weight="700">-</text>
                <text x="393" y="145" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">+</text>
                <text x="381" y="111" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">9</text>
                <text x="381" y="146" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">10</text>
                <text x="445" y="124" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">8</text>

                <!-- Non-inverting GND -->
                <line x1="386" y1="140" x2="373" y2="140" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="373" y1="140" x2="373" y2="168" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="365" y1="168" x2="381" y2="168" stroke="#94a3b8" stroke-width="1.5" />
                <text id="svg-kp-gain" x="422" y="178" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono" font-size="9.5" font-weight="600">Kp = 3.60</text>
              </g>

              <!-- ========================================================= -->
              <!-- STAGE 2B (MIDDLE): U2:D INTEGRAL (I) CONTROLLER           -->
              <!-- ========================================================= -->
              <g id="stage-u2d" class="stage-group" data-stage="u2d">
                <rect class="stage-box" x="334" y="204" width="150" height="144" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.6" />
                <text x="409" y="221" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono" font-size="11" font-weight="700">U2:D (I-Stage)</text>
                <text x="409" y="233" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9">TL074 Pins 12,13,14</text>

                <!-- Feedback Capacitor Ci = 100nF -->
                <line x1="370" y1="275" x2="370" y2="248" stroke="#fbbf24" stroke-width="1.5" />
                <line x1="370" y1="248" x2="403" y2="248" stroke="#fbbf24" stroke-width="1.5" />
                <line x1="403" y1="241" x2="403" y2="255" stroke="#fbbf24" stroke-width="2.2" />
                <line x1="411" y1="241" x2="411" y2="255" stroke="#fbbf24" stroke-width="2.2" />
                <line x1="411" y1="248" x2="458" y2="248" stroke="#fbbf24" stroke-width="1.5" />
                <line x1="458" y1="248" x2="458" y2="288" stroke="#fbbf24" stroke-width="1.5" />
                <text id="svg-ci-val" x="409" y="266" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono" font-size="9.5" font-weight="700">Ci=100nF</text>

                <!-- Input Resistor Ri -->
                <rect x="339" y="271" width="28" height="8" rx="1.5" fill="#451a03" stroke="#fbbf24" stroke-width="1.3" />
                <text id="svg-ri-val" x="353" y="265" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono" font-size="8.5" font-weight="700">7.41k</text>
                <line x1="367" y1="275" x2="386" y2="275" stroke="#fbbf24" stroke-width="1.5" />

                <!-- Op-Amp Triangle U2:D -->
                <polygon points="386,265 386,312 440,288" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8" />
                <text x="393" y="279" fill="#f87171" font-family="JetBrains Mono" font-size="11" font-weight="700">-</text>
                <text x="393" y="305" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">+</text>
                <text x="381" y="271" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">13</text>
                <text x="381" y="306" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">12</text>
                <text x="445" y="284" fill="#94a3b8" font-family="JetBrains Mono" font-size="8.5">14</text>

                <!-- Non-inverting GND -->
                <line x1="386" y1="300" x2="373" y2="300" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="373" y1="300" x2="373" y2="328" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="365" y1="328" x2="381" y2="328" stroke="#94a3b8" stroke-width="1.5" />
                <text id="svg-ki-gain" x="422" y="339" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono" font-size="9.5" font-weight="600">Ki = 1350 /s</text>
              </g>

              <!-- ========================================================= -->
              <!-- STAGE 2C (BOTTOM): U3:A DERIVATIVE (D) CONTROLLER         -->
              <!-- ========================================================= -->
              <g id="stage-u3a" class="stage-group" data-stage="u3a">
                <rect class="stage-box" x="334" y="365" width="150" height="150" rx="8" fill="#0f172a" stroke="#a78bfa" stroke-width="1.6" />
                <text x="409" y="382" text-anchor="middle" fill="#a78bfa" font-family="JetBrains Mono" font-size="11" font-weight="700">U3:A (D-Stage)</text>
                <text x="409" y="394" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9">Filtered Differentiator</text>

                <!-- Feedback Resistor Rd -->
                <line x1="382" y1="442" x2="382" y2="412" stroke="#a78bfa" stroke-width="1.5" />
                <line x1="382" y1="412" x2="394" y2="412" stroke="#a78bfa" stroke-width="1.5" />
                <rect x="394" y="406" width="44" height="12" rx="2" fill="#2e1065" stroke="#a78bfa" stroke-width="1.4" />
                <line x1="438" y1="412" x2="458" y2="412" stroke="#a78bfa" stroke-width="1.5" />
                <line x1="458" y1="412" x2="458" y2="455" stroke="#a78bfa" stroke-width="1.5" />
                <text id="svg-rd-val" x="416" y="430" text-anchor="middle" fill="#ddd6fe" font-family="JetBrains Mono" font-size="9.5" font-weight="700">Rd=22.0k</text>

                <!-- Series Input Filter Rf_d + Capacitor Cd -->
                <rect x="338" y="438" width="18" height="7" rx="1.5" fill="#1e293b" stroke="#a78bfa" stroke-width="1.2" />
                <text id="svg-rfd-val" x="347" y="433" text-anchor="middle" fill="#c4b5fd" font-family="JetBrains Mono" font-size="8">2.2k</text>
                <line x1="356" y1="442" x2="365" y2="442" stroke="#a78bfa" stroke-width="1.5" />
                <line x1="365" y1="435" x2="365" y2="449" stroke="#a78bfa" stroke-width="2.2" />
                <line x1="371" y1="435" x2="371" y2="449" stroke="#a78bfa" stroke-width="2.2" />
                <text id="svg-cd-val" x="368" y="460" text-anchor="middle" fill="#ddd6fe" font-family="JetBrains Mono" font-size="8">100nF</text>
                <line x1="371" y1="442" x2="392" y2="442" stroke="#a78bfa" stroke-width="1.5" />

                <!-- Op-Amp Triangle U3:A -->
                <polygon points="392,432 392,478 444,455" fill="#1e293b" stroke="#a78bfa" stroke-width="1.8" />
                <text x="399" y="446" fill="#f87171" font-family="JetBrains Mono" font-size="11" font-weight="700">-</text>
                <text x="399" y="472" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">+</text>

                <!-- Non-inverting GND -->
                <line x1="392" y1="467" x2="380" y2="467" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="380" y1="467" x2="380" y2="494" stroke="#94a3b8" stroke-width="1.3" />
                <line x1="372" y1="494" x2="388" y2="494" stroke="#94a3b8" stroke-width="1.5" />
                <text id="svg-kd-gain" x="424" y="505" text-anchor="middle" fill="#a78bfa" font-family="JetBrains Mono" font-size="9.5" font-weight="600">Kd = 0.0022</text>
              </g>

              <!-- Output Wires from P, I, D Branches into U1:A Output Summer -->
              <line x1="440" y1="128" x2="484" y2="128" stroke="#38bdf8" stroke-width="2" />
              <polyline id="wire-out-p" points="484,128 504,128 504,252 522,252" fill="none" stroke="#38bdf8" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-cyan)" />
              <line x1="440" y1="288" x2="484" y2="288" stroke="#fbbf24" stroke-width="2" />
              <line id="wire-out-i" x1="484" y1="288" x2="522" y2="288" stroke="#fbbf24" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-amber)" />
              <line x1="444" y1="455" x2="484" y2="455" stroke="#a78bfa" stroke-width="2" />
              <polyline id="wire-out-d" points="484,455 504,455 504,310 522,310" fill="none" stroke="#a78bfa" stroke-width="2" class="current-wire flow-forward" marker-end="url(#arrow-violet)" />

              <!-- ========================================================= -->
              <!-- STAGE 3: U1:A OUTPUT INVERTING SUMMER                     -->
              <!-- ========================================================= -->
              <g id="stage-u1a" class="stage-group" data-stage="u1a">
                <rect class="stage-box" x="526" y="190" width="116" height="175" rx="8" fill="#0f172a" stroke="#34d399" stroke-width="1.6" />
                <text x="584" y="208" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="11" font-weight="700">U1:A (Sum)</text>
                <text x="584" y="220" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono" font-size="9">TL074 Pins 1,2,3</text>

                <!-- Feedback Resistor R2 = 10k -->
                <line x1="556" y1="265" x2="556" y2="235" stroke="#94a3b8" stroke-width="1.4" />
                <rect x="568" y="229" width="34" height="11" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="556" y1="235" x2="568" y2="235" stroke="#94a3b8" stroke-width="1.4" />
                <line x1="602" y1="235" x2="628" y2="235" stroke="#94a3b8" stroke-width="1.4" />
                <line x1="628" y1="235" x2="628" y2="278" stroke="#94a3b8" stroke-width="1.4" />
                <text x="585" y="249" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono" font-size="8.5">R2=10k</text>

                <!-- 3 Summing input resistors (P, I, D) -->
                <rect x="530" y="249" width="18" height="6" rx="1" fill="#1e293b" stroke="#38bdf8" stroke-width="1.1" />
                <rect x="530" y="285" width="18" height="6" rx="1" fill="#1e293b" stroke="#fbbf24" stroke-width="1.1" />
                <rect x="530" y="307" width="18" height="6" rx="1" fill="#1e293b" stroke="#a78bfa" stroke-width="1.1" />
                <line x1="548" y1="252" x2="556" y2="252" stroke="#38bdf8" stroke-width="1.2" />
                <line x1="548" y1="288" x2="556" y2="288" stroke="#fbbf24" stroke-width="1.2" />
                <line x1="548" y1="310" x2="556" y2="310" stroke="#a78bfa" stroke-width="1.2" />
                <line x1="556" y1="252" x2="556" y2="310" stroke="#e2e8f0" stroke-width="1.3" />
                <line x1="556" y1="265" x2="570" y2="265" stroke="#e2e8f0" stroke-width="1.4" />

                <!-- Op-Amp Triangle U1:A -->
                <polygon points="570,254 570,302 620,278" fill="#1e293b" stroke="#34d399" stroke-width="1.8" />
                <text x="576" y="267" fill="#f87171" font-family="JetBrains Mono" font-size="10" font-weight="700">-</text>
                <text x="576" y="295" fill="#34d399" font-family="JetBrains Mono" font-size="10" font-weight="700">+</text>

                <!-- GND -->
                <line x1="570" y1="291" x2="562" y2="291" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="562" y1="291" x2="562" y2="332" stroke="#94a3b8" stroke-width="1.2" />
                <line x1="555" y1="332" x2="569" y2="332" stroke="#94a3b8" stroke-width="1.4" />
                <text x="584" y="352" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="9.5">u(t) = C(s)·E(s)</text>
              </g>

              <!-- Wire from Controller U1:A to Plant Block -->
              <line x1="620" y1="278" x2="642" y2="278" stroke="#34d399" stroke-width="2.4" />
              <line id="wire-u-plant" x1="642" y1="278" x2="684" y2="278" stroke="#34d399" stroke-width="2.4" class="current-wire flow-forward" marker-end="url(#arrow-green)" />
              <text id="curr-lbl-u" x="652" y="269" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono" font-size="8.5">+I_u</text>

              <!-- ========================================================= -->
              <!-- DYNAMIC PLANT STAGES CONTAINER (Rendered via JS)          -->
              <!-- ========================================================= -->
              <g id="dynamic-plant-svg"></g>

              <!-- ========================================================= -->
              <!-- CLOSED FEEDBACK LOOP LINE FROM PLANT OUTPUT TO U2:B       -->
              <!-- ========================================================= -->
              <polyline id="wire-feedback" points="1212,285 1212,552 128,552 128,291 150,291"
                        fill="none" stroke="#fb7185" stroke-width="2.2"
                        class="current-wire flow-forward" marker-end="url(#arrow-rose)" />
              <text id="curr-lbl-fb" x="660" y="544" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono" font-size="9.5" font-weight="600">
                ← Negative Feedback Current Path I_fb = y(t) / 10kΩ (Returns to U2:B Virtual Ground)
              </text>

              <!-- Bottom Status & Transfer Function Banner inside SVG -->
              <g transform="translate(18, 578)">
                <rect x="0" y="0" width="1184" height="112" rx="10" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
                <text x="20" y="25" fill="#38bdf8" font-family="JetBrains Mono" font-size="11" font-weight="700">
                  REAL-TIME ANALOG CIRCUIT SUMMARY &amp; CURRENT FLOW LEGEND:
                </text>
                <text id="svg-eq-text" x="20" y="49" fill="#f8fafc" font-family="JetBrains Mono" font-size="12.5" font-weight="600">
                  C(s) = 3.60 + 1350.0/s + 0.0022s/(0.00022s+1)  |  Rp = 36.0kΩ, Ri = 7.41kΩ (Ci=100nF), Rd = 22.0kΩ, Rf_d = 2.20kΩ (Cd=100nF)
                </text>
                <text id="svg-flow-legend-text" x="20" y="74" fill="#34d399" font-family="JetBrains Mono" font-size="10.5">
                  ● Animated Dashes Show Conventional Current Flow Direction: Forward (+) during step rise; Reverses (-) during overshoot braking!
                </text>
                <text x="20" y="96" fill="#94a3b8" font-family="JetBrains Mono" font-size="10">
                  ● Click any op-amp stage block above to inspect exact pinouts, resistor/capacitor formulas, and node voltages.
                </text>
              </g>
            </svg>`;
