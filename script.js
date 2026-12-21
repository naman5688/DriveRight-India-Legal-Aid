const lawsData = [
    {
        section: "Section 3 & Section 181",
        category: "licensing",
        title: "Necessity for Driving Licence",
        clauses: [
            "<strong>Section 3(1):</strong> No person shall drive a motor vehicle in any public place unless they hold an effective driving licence issued to them authorizing them to drive that specific class of vehicle (e.g., LMV).",
            "<strong>Section 3(2):</strong> Conditions apply for Learner's Licence holders (must display 'L' plate in front and rear, and be accompanied by a permanent DL holder)."
        ],
        fine: "₹5,000 and/or imprisonment up to 3 months (Section 181). Allowing an unauthorized person to drive also attracts ₹5,000 fine on the owner (Section 180).",
        tip: "Always carry a valid LMV Driving Licence. If driving on a Learner's Licence, display red 'L' stickers and ensure a permanent DL holder sits in the front passenger seat."
    },
    {
        section: "Section 4 & Section 199A",
        category: "licensing",
        title: "Age Limit & Offenses by Juveniles (Underage Driving)",
        clauses: [
            "<strong>Section 4(1):</strong> No person under the age of 18 years shall drive a motor vehicle in any public place.",
            "<strong>Section 199A(1) & (2):</strong> Where an offense is committed by a juvenile, the guardian or owner of the motor vehicle shall be deemed guilty and liable for punishment unless proven it happened without their knowledge."
        ],
        fine: "₹25,000 fine + 3 years imprisonment for guardian/owner + Cancellation of vehicle RC for 12 months + Juvenile ineligible for DL until age 25.",
        tip: "Never hand over car keys to anyone under 18 years of age, even inside gated societies or empty roads."
    },
    {
        section: "Section 130 (Sub-clauses 1, 2, 3 & 4)",
        category: "documents",
        title: "Duty to Produce Licence and Certificate of Registration",
        clauses: [
            "<strong>Sub-clause (1):</strong> The driver of a motor vehicle in any public place shall, on demand by any police officer in uniform, produce their driving licence for examination.",
            "<strong>Sub-clause (2):</strong> The person in charge of the vehicle shall produce the Certificate of Registration (RC), Insurance, and Fitness/PUC on demand.",
            "<strong>Sub-clause (3):</strong> If certificates are not in possession at the time, the owner/driver has 15 days to produce attested copies at the specified police station."
        ],
        fine: "₹500 under Section 177 (General Offense) if failed to produce within stipulated time.",
        tip: "Save your DL, RC, Insurance, and PUC inside the official DigiLocker or mParivahan app (valid under CMVR Rule 139)."
    },
    {
        section: "Section 39 & Section 192",
        category: "documents",
        title: "Necessity for Registration & HSRP Number Plates",
        clauses: [
            "<strong>Section 39:</strong> No person shall drive any motor vehicle and no owner shall cause/permit the vehicle to be driven in any public place unless the vehicle is registered and displays the registration mark clearly.",
            "<strong>Rule 50 & 51 CMVR:</strong> Vehicles must display High Security Registration Plates (HSRP) with standard font; fancy/stylized fonts or regional scripts on plates are illegal."
        ],
        fine: "₹5,000 for 1st offense; ₹10,000 and/or up to 1 year jail for subsequent offense (Section 192).",
        tip: "Ensure your car has government-approved HSRP plates with the snap-lock and hologram intact—never use fancy fonts or political/caste stickers on plates."
    },
    {
        section: "Section 146 & Section 196",
        category: "documents",
        title: "Necessity for Insurance Against Third-Party Risk",
        clauses: [
            "<strong>Section 146(1):</strong> No person shall use, except as a passenger, or cause/allow any other person to use a motor vehicle in a public place unless there is in force a valid policy of insurance complying with Chapter XI (minimum Third-Party liability)."
        ],
        fine: "₹2,000 and/or 3 months imprisonment (1st offense); ₹4,000 and/or 3 months jail (subsequent offense).",
        tip: "Renew your car insurance before midnight on the expiry date. Keep the PDF policy downloaded offline on your phone."
    },
    {
        section: "Section 190(2) & Rule 115(7) CMVR",
        category: "documents",
        title: "Pollution Under Control (PUC) & Noise Standards",
        clauses: [
            "<strong>Rule 115(7) CMVR:</strong> After the expiry of 1 year from the date of first registration of a new motor vehicle, every vehicle must carry a valid 'Pollution Under Control' certificate.",
            "<strong>Section 190(2):</strong> Driving a vehicle that violates prescribed standards of road safety, control of noise, and air pollution is a punishable offense."
        ],
        fine: "₹10,000 and/or up to 6 months imprisonment + 3-month disqualification of Driving Licence.",
        tip: "Get a PUC check at any authorized emission testing center every 6 months (or every 12 months for BS6 cars)."
    },
    {
        section: "Section 194B (Sub-clauses 1 & 2)",
        category: "safety",
        title: "Use of Safety Belts and Seating of Children",
        clauses: [
            "<strong>Sub-clause (1):</strong> Whoever drives a motor vehicle without wearing a safety belt or carries passengers not wearing safety belts shall be punishable.",
            "<strong>Sub-clause (2):</strong> Whoever drives a motor vehicle or causes/allows a motor vehicle to be driven with a child not attaining the age of 14 years not secured by a safety belt or child restraint system shall be punishable."
        ],
        fine: "₹1,000 per violation.",
        tip: "Ensure BOTH front-seat and rear-seat passengers fasten their seatbelts before starting the car."
    },
    {
        section: "Section 183 (Sub-clauses 1 & 2)",
        category: "safety",
        title: "Driving at Excessive Speed",
        clauses: [
            "<strong>Sub-clause (1):</strong> Whoever drives a motor vehicle in contravention of the speed limits referred to in Section 112 (notified by Central/State authorities).",
            "<strong>Sub-clause (2):</strong> Whoever causes any person employed by them to drive in contravention of speed limits."
        ],
        fine: "₹1,000 to ₹2,000 for Light Motor Vehicles (LMV); Impoundment of DL on repeat offense.",
        tip: "Watch for speed-limit signs on highways, city flyovers, and school zones, as automated ANPR speed cameras issue e-challans automatically."
    },
    {
        section: "Section 184 (Sub-clauses a, b, c, d, e & f)",
        category: "safety",
        title: "Driving Dangerously & Handheld Mobile Phone Use",
        clauses: [
            "<strong>Sub-clause (a):</strong> Jumping a red light.",
            "<strong>Sub-clause (b):</strong> Violating a mandatory stop sign.",
            "<strong>Sub-clause (c):</strong> Use of handheld communication devices (mobile phones) while driving.",
            "<strong>Sub-clause (d):</strong> Passing or overtaking other vehicles in a manner contrary to law.",
            "<strong>Sub-clause (e):</strong> Driving against the authorized flow of traffic (wrong-side driving).",
            "<strong>Sub-clause (f):</strong> Driving in any manner that falls far below what would be expected of a competent and careful driver."
        ],
        fine: "₹1,000 to ₹5,000 and/or 6 months to 1 year jail (1st offense); ₹10,000 and/or up to 2 years jail (2nd offense within 3 years) + DL seizure.",
        tip: "Mount your phone on the dashboard for GPS navigation—only touch it when parked safely on the roadside."
    },
    {
        section: "Section 194E",
        category: "safety",
        title: "Failure to Allow Free Passage to Emergency Vehicles",
        clauses: [
            "<strong>Section 194E:</strong> Whoever while driving a motor vehicle fails to draw to the side of the road, on the approach of a fire service vehicle, an ambulance, or other emergency vehicle notified by the State Government."
        ],
        fine: "₹10,000 and/or imprisonment up to 6 months.",
        tip: "Immediately pull safely to the left lane and slow down whenever you hear an ambulance or fire engine siren."
    },
    {
        section: "Section 122 & Section 177A",
        category: "safety",
        title: "Leaving Vehicle in Dangerous Position & Improper Parking",
        clauses: [
            "<strong>Section 122:</strong> No person in charge of a motor vehicle shall cause or allow the vehicle to remain at rest on any road in such a position or condition as to cause danger, obstruction, or undue inconvenience to other road users.",
            "<strong>Section 177A:</strong> Violation of Road Regulations made under Section 118 (parking in No-Parking zones, footpaths, or zebra crossings)."
        ],
        fine: "₹500 to ₹1,500 + Towing charges if vehicle is removed by authorities under Section 127.",
        tip: "Never park within 15 meters of an intersection, on zebra crossings, or in front of hospital/residential gates."
    },
    {
        section: "Section 185 (Sub-clauses a & b)",
        category: "severe",
        title: "Driving by a Drunken Person or Under Influence of Drugs",
        clauses: [
            "<strong>Sub-clause (a):</strong> Whoever drives or attempts to drive a motor vehicle while having alcohol exceeding <strong>30 mg per 100 ml of blood</strong> detected in a test by a breath analyzer.",
            "<strong>Sub-clause (b):</strong> Driving under the influence of a drug to such an extent as to be incapable of exercising proper control over the vehicle."
        ],
        fine: "₹10,000 and/or up to 6 months imprisonment (1st offense); ₹15,000 and/or up to 2 years imprisonment (2nd offense within 3 years).",
        tip: "Book a cab or designated driver if you have consumed any alcohol. Even a single drink can cross the 30 mg/100 ml limit."
    },
    {
        section: "Section 189",
        category: "severe",
        title: "Racing and Trials of Speed",
        clauses: [
            "<strong>Section 189:</strong> Whoever without the written consent of the State Government permits or takes part in a race or trial of speed of any kind between motor vehicles in any public place."
        ],
        fine: "₹5,000 and/or up to 3 months jail (1st offense); ₹10,000 and/or up to 1 year jail (subsequent offense).",
        tip: "Never engage in street racing or reckless acceleration challenges on public roads."
    },
    {
        section: "Section 134 (Sub-clauses a, b & c) & Section 187",
        category: "severe",
        title: "Duty of Driver in Case of Accident and Injury",
        clauses: [
            "<strong>Sub-clause (a):</strong> Take all reasonable steps to secure medical attention for the injured person by conveying them to the nearest hospital, unless it is not practicable on account of mob fury.",
            "<strong>Sub-clause (b):</strong> Give on demand by a police officer any information required, or report the circumstances at the nearest police station within 24 hours.",
            "<strong>Sub-clause (c):</strong> Give insurance policy details and driver information to the insurer in writing."
        ],
        fine: "₹5,000 and/or up to 6 months jail (1st offense); ₹10,000 and/or up to 1 year jail (2nd offense) under Section 187.",
        tip: "Never flee an accident scene (Hit & Run). If you fear mob violence, drive straight to the nearest police station and report the incident."
    },
    {
        section: "Section 52(1) & Section 182A(4)",
        category: "modifications",
        title: "Unauthorized Alteration in Motor Vehicle",
        clauses: [
            "<strong>Section 52(1):</strong> No owner of a motor vehicle shall so alter the vehicle that the particulars contained in the Certificate of Registration are at variance with those originally specified by the manufacturer (engine swap, chassis cutting, fuel type change without RTO endorsement)."
        ],
        fine: "₹5,000 per alteration + Suspension/Cancellation of Registration Certificate.",
        tip: "Obtain prior RTO permission before converting to CNG/LPG or changing vehicle color."
    },
    {
        section: "Rule 100(2) CMVR & Supreme Court Directive",
        category: "modifications",
        title: "Safety Glass & Tinted Sun-Film Ban",
        clauses: [
            "<strong>Rule 100(2) CMVR:</strong> The glass of the windscreen and rear window of every motor vehicle shall be maintained such that Visual Light Transmission (VLT) is not less than <strong>70%</strong>, and side windows not less than <strong>50%</strong>.",
            "<strong>Supreme Court Ruling (Avishek Goenka vs. Union of India):</strong> Applying any aftermarket black sun-film or tint sheets on car windows is strictly prohibited."
        ],
        fine: "₹500 to ₹1,000 on spot + Mandatory removal of sun-film by traffic police.",
        tip: "Only use factory-fitted OEM UV-cut glass; never paste aftermarket black films or use magnetic window curtains while driving."
    },
    {
        section: "Rule 119 & Rule 120 CMVR / Section 190(2)",
        category: "modifications",
        title: "Horns, Multi-Toned Horns & Loud Exhausts",
        clauses: [
            "<strong>Rule 119(2) CMVR:</strong> No motor vehicle shall be fitted with any multi-toned horn giving a succession of different notes or with any other sound-producing device giving an unduly harsh, shrill, loud, or alarming noise.",
            "<strong>Rule 120 CMVR:</strong> Every motor vehicle shall be fitted with a silencer to reduce exhaust noise within prescribed decibel limits."
        ],
        fine: "₹1,000 to ₹10,000 under Section 190(2) + Seizure of modified exhaust/pressure horn.",
        tip: "Stick to factory-fitted horns and stock exhausts; avoid honking in Silent Zones (hospitals, schools, courts)."
    },
    {
        section: "Rule 106 CMVR & Section 177",
        category: "modifications",
        title: "Headlight High-Beam & Aftermarket LED Bars",
        clauses: [
            "<strong>Rule 106 CMVR:</strong> No headlamp shall be used in a manner that dazzles oncoming traffic; every vehicle must have a functional dipper (low-beam) mechanism.",
            "<strong>Aftermarket Off-Road LED Bars:</strong> Uncovered auxiliary floodlights/LED light bars mounted on bumpers or roofs are illegal on public roads."
        ],
        fine: "₹500 to ₹1,000 under Section 177 / Section 190.",
        tip: "Always switch to low-beam on city roads and when approaching oncoming traffic on highways."
    }
];

const container = document.getElementById('lawCardsContainer');
const searchInput = document.getElementById('searchInput');
const lawsSection = document.getElementById('lawsSection');
const rightsSection = document.getElementById('rightsSection');
const resultCount = document.getElementById('resultCount');

function renderLaws(list) {
    container.innerHTML = '';
    resultCount.textContent = `Showing ${list.length} Section${list.length === 1 ? '' : 's'}`;

    if (list.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem; background: white; border-radius: 8px; color: var(--muted);">No matching sections or rules found. Try searching for <strong>"130"</strong>, <strong>"seatbelt"</strong>, <strong>"PUC"</strong>, <strong>"tint"</strong>, or <strong>"185"</strong>.</p>`;
        return;
    }

    list.forEach(law => {
        const card = document.createElement('div');
        card.className = 'card';
        const clausesHTML = law.clauses.map(c => `<li>${c}</li>`).join('');

        card.innerHTML = `
            <div>
                <span class="badge">${law.section}</span>
                <h3>${law.title}</h3>
                <div class="clauses-box">
                    <strong>Clauses & Sub-Clauses:</strong>
                    <ul>${clausesHTML}</ul>
                </div>
                <div class="avoid-tip">✔ How to Avoid Fine: ${law.tip}</div>
            </div>
            <div class="fine-box">
                <span class="fine-label">Statutory Penalty:</span>
                <span class="fine-amount">${law.fine}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterCategory(category, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    searchInput.value = '';

    if (category === 'rights') {
        lawsSection.classList.add('hidden');
        rightsSection.classList.remove('hidden');
    } else {
        rightsSection.classList.add('hidden');
        lawsSection.classList.remove('hidden');
        if (category === 'all') {
            renderLaws(lawsData);
        } else {
            renderLaws(lawsData.filter(item => item.category === category));
        }
    }
}

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    rightsSection.classList.add('hidden');
    lawsSection.classList.remove('hidden');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.tab-btn').classList.add('active');

    const filtered = lawsData.filter(law =>
        law.section.toLowerCase().includes(term) ||
        law.title.toLowerCase().includes(term) ||
        law.clauses.some(c => c.toLowerCase().includes(term)) ||
        law.fine.toLowerCase().includes(term) ||
        law.tip.toLowerCase().includes(term)
    );
    renderLaws(filtered);
});

// Initial load
renderLaws(lawsData);
