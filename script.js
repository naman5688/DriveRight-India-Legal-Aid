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
