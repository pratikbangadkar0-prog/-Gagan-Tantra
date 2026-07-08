// ==========================================
// GAGAN TANTRA AGRI-INTELLIGENCE ENGINE
// JavaScript for Multi-Page Router, Multi-Language, NDVI & IoT Charts
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // ------------------------------------------
    // GLOBAL STATE
    // ------------------------------------------
    const state = {
        language: "en",
        activePage: "page-overview",
        selectedSampleLeaf: null,
        activeAlert: null,
        gisLayer: "ndvi",
        gisTimelineIndex: 6, // Latest index (Today)
        sensitivity: 0.75,
        cutoff: 85,
        temperature: 0.2,
        soilMoisture: 72,
        soilTemp: 32,
        npk: { N: 140, P: 45, K: 195 }
    };

    // Dates for the satellite history slider
    const timelineDates = {
        en: ["June 01, 2026", "June 10, 2026", "June 18, 2026", "June 25, 2026", "July 01, 2026", "July 04, 2026", "July 07, 2026 (Today)"],
        hi: ["01 जून, 2026", "10 जून, 2026", "18 जून, 2026", "25 जून, 2026", "01 जुलाई, 2026", "04 जुलाई, 2026", "07 जुलाई, 2026 (आज)"],
        mr: ["०१ जून, २०२६", "१० जून, २०२६", "१८ जून, २०२६", "२५ जून, २०२६", "०१ जुलै, २०२६", "०४ जुलै, २०२६", "०७ जुलै, २०२६ (आज)"]
    };

    // ------------------------------------------
    // TRANSLATIONS DICTIONARY
    // ------------------------------------------
    const translations = {
        en: {
            team_label: "Team:",
            header_title: "BHARATIYA ANTARIKSH HACKATHON 2026",
            header_subtitle: "AI-Powered Agriculture Solutions — Zero-Shot Hyper-Local Crop Survival Assistant",
            leader_label: "Leader:",
            phone_section_tag: "Farmer Client App",
            app_title: "Gagan Krishi",
            phone_location: "Nagpur, Maharashtra",
            phone_village: "Village Ward: Kalmeshwar",
            phone_weather_desc: "Partly Cloudy",
            health_score_lbl: "Crop Health Score",
            risk_level_lbl: "Active Risk Level",
            risk_med: "Medium",
            risk_high: "CRITICAL",
            risk_stable_sub: "Weather conditions stable",
            btn_scan_title: "Scan Crop Leaf",
            btn_scan_desc: "Detect diseases using AI Camera",
            btn_voice_title: "Ask Voice Assistant",
            btn_voice_desc: "Multilingual speech advisory",
            btn_reports_title: "View Hyper-Local Data",
            btn_reports_desc: "Soil, moisture & NDVI reports",
            critical_alert_title: "CRITICAL ALERT ACTIVE",
            storm_alert_banner: "Heavy rain expected. Tap to view.",
            back_btn: "Back",
            home_btn: "Home",
            scan_header: "Crop Diagnosis",
            scan_ready_lbl: "Ready to analyze crop leaf",
            scan_tip: "Click below to upload, use webcam, or try a sample leaf.",
            quick_test_lbl: "Quick Test Leaves:",
            disease_blight_name: "Leaf Blight",
            disease_rust_name: "Rust",
            disease_healthy_name: "Healthy Leaf",
            camera_ctrl: "Camera",
            analyze_ctrl: "Analyze Crop",
            upload_ctrl: "Upload",
            result_header: "AI Diagnosis Result",
            confidence_lbl: "Confidence:",
            risk_severity_lbl: "Risk Severity:",
            action_plan_lbl: "Preventive Action Plan",
            verification_lbl: "Data Source Verification",
            save_ack_lbl: "Save & Acknowledge Advisory",
            voice_header: "Voice Assistant",
            voice_status_tap: "Tap Mic & Ask a Question",
            voice_welcome: "Namaskar! Main aapka Gagan Krishi sahayak hoon. Hindi ya English mein kuch bhi poochiye (e.g., 'Soybean leaf blight treatment', 'Nagpur weather today')",
            suggested_lbl: "Suggested Questions:",
            suggest_1: "Soybean leaf disease remedy",
            suggest_2: "Nagpur soil moisture",
            suggest_3: "Is rain expected today?",
            dismiss_btn: "Dismiss",
            risk_alert_header: "Risk Alert",
            storm_alert_title_text: "Heavy Rain & Storm Alert",
            nagpur_region: "Nagpur Region",
            risk_lbl: "Risk:",
            risk_crit: "CRITICAL",
            storm_alert_desc_text: "IMD satellite radar forecasts extreme convective precipitation (+45mm/hr) within the next 2 hours. Soil water saturation levels are currently at 89%, causing high risk of root logging.",
            immediate_action_lbl: "Immediate Action Plan",
            ack_mute_lbl: "Acknowledge & Mute",
            nav_home: "Home",
            nav_diagnose: "Diagnose",
            nav_voice: "Voice AI",
            sidebar_brand_title: "Gagan Intel",
            menu_overview: "Overview",
            menu_gis: "Satellite GIS",
            menu_analytics: "Analytics",
            menu_control: "Control Room",
            menu_schemes: "Govt Schemes",
            status_online: "System: Online",
            page_overview_title: "Agri-Intelligence Overview",
            page_overview_subtitle: "Real-time indicators and space-to-farm solution analytics.",
            stat_active_alerts: "Active Warnings",
            stat_avg_ndvi: "Mean NDVI Index",
            stat_soil_moisture: "Soil Saturation",
            project_abstract_title: "Project Abstract & Methodology",
            project_abstract_text: "This solution integrates real-time satellite imagery indicators (NDVI, NDWI, Thermal signatures) from the ISRO Bhuvan geospatial platform with hyper-local fields IoT sensors data (soil moisture, temperature, chemical NPK). Using zero-shot AI reasoning model (Llama-3 & Gemini APIs) and client-side computer vision leaf-based disease classification (YOLOv11), Gagan Tantra assists small farmers with early threat warning alerts, preventive actions, and multilingual audio advisories to reduce crop yield losses.",
            team_credits_title: "Gagan Tantra Team Profiles",
            page_gis_title: "ISRO Bhuvan Satellite GIS Viewer",
            page_gis_subtitle: "Geospatial grid index visualization for agricultural zones.",
            gis_connected: "Bhuvan Portal Connected",
            layer_ndvi: "NDVI (Vegetation)",
            layer_moisture: "Soil Moisture",
            layer_thermal: "Thermal Index",
            legend_title: "Index Scale",
            legend_min: "0.0 (Stress)",
            legend_mid: "0.5 (Moderate)",
            legend_max: "1.0 (Healthy)",
            gis_analysis_header: "Grid Diagnostics",
            gis_lbl_coord: "Coordinate Grid",
            gis_lbl_crop: "Crop Context",
            soybean_cotton: "Soybean/Cotton",
            gis_lbl_ndvi: "Average NDVI",
            gis_lbl_pass: "Last Satellite Pass",
            pass_date: "July 07, 2026",
            timeline_lbl: "Satellite History",
            today_tick: "Today",
            gis_ai_insight: "AI Insight: Vegetation density is stable. High moisture saturation spotted in low drainage zones requires immediate drainage monitoring.",
            page_charts_title: "Telemetry Sensor Analytics",
            page_charts_subtitle: "Real-time IoT sensors node logs and predictions.",
            moisture_temp_chart_title: "Soil Moisture & Temperature Trends",
            moisture_temp_chart_subtitle: "Hyper-local readings combined with rainfall forecast.",
            npk_chart_title: "NPK Macronutrients Concentration (PPM)",
            npk_chart_subtitle: "Spectroscopic soil analysis outputs.",
            sensor_1_lbl: "IoT Node 1 (North Field) - Online",
            sensor_2_lbl: "IoT Node 2 (South Field) - Online",
            page_control_title: "Agri-Intelligence Control Room",
            page_control_subtitle: "Inject environmental anomalies and calibrate fusion stack.",
            anomaly_injector_title: "Risk Alert Injector",
            anomaly_injector_desc: "Simulate environmental anomalies to push warnings directly to the Farmer Mobile Client App.",
            storm_trigger_title: "Convective Rainfall (Storm)",
            storm_trigger_desc: "Simulates heavy downpour alert & saturated soil logs",
            trigger_btn: "Trigger Alert",
            drought_trigger_title: "Extreme Heat & Drought",
            drought_trigger_desc: "Simulates moisture depletion & dry soil stress warnings",
            pest_trigger_title: "Locust Outbreak Warning",
            pest_trigger_desc: "Simulates swarm movements reports based on visual AI data",
            clear_trigger_title: "Clear All Active Alerts",
            clear_trigger_desc: "Restores the system to normal operations",
            clear_btn: "Clear Alerts",
            hyperparameters_title: "Zero-Shot AI Tuning",
            hyperparameters_desc: "Calibrate neural models and confidence parameters.",
            model_sensitivity_lbl: "Decision Sensitivity",
            model_cutoff_lbl: "Confidence Threshold",
            model_temp_lbl: "LLM Creativity Temperature",
            fusion_status_lbl: "Integrated Stack Status",
            page_schemes_title: "Pradhan Mantri Krishi Schemes",
            page_schemes_subtitle: "Centralized government policies, financial support, and crop insurance search.",
            chip_all: "All Schemes",
            chip_insurance: "Crop Insurance",
            chip_subsidy: "Subsidies & Benefits",
            chip_irrigation: "Irrigation & Soil",
            footer_team_header: "Gagan Tantra Team Members",
            leader_role: "Leader",
            footer_tech_header: "Agri-Intelligence Technology Stack",
            footer_copyright: "© 2026 Team Gagan Tantra. Built for Bharatiya Antariksh Hackathon 2026."
        },
        hi: {
            team_label: "टीम:",
            header_title: "भारतीय अंतरिक्ष हैकाथॉन 2026",
            header_subtitle: "एआई-संचालित कृषि समाधान — जीरो-शॉट हाइपर-लोकल फसल जीवन सहायक",
            leader_label: "लीडर:",
            phone_section_tag: "किसान मोबाइल ऐप",
            app_title: "गगन कृषि",
            phone_location: "नागपुर, महाराष्ट्र",
            phone_village: "ग्राम वार्ड: कलमेश्वर",
            phone_weather_desc: "आंशिक रूप से बादल",
            health_score_lbl: "फसल स्वास्थ्य स्कोर",
            risk_level_lbl: "सक्रिय जोखिम स्तर",
            risk_med: "मध्यम",
            risk_high: "गंभीर",
            risk_stable_sub: "मौसम की स्थिति सामान्य",
            btn_scan_title: "फसल पत्ती स्कैन करें",
            btn_scan_desc: "एआई कैमरा का उपयोग कर बीमारियों का पता लगाएं",
            btn_voice_title: "आवाज सहायक से पूछें",
            btn_voice_desc: "बहुभाषी भाषण सलाह एवं सहायता",
            btn_reports_title: "हाइपर-लोकल डेटा देखें",
            btn_reports_desc: "मिट्टी, नमी और एनडीवीआई रिपोर्ट",
            critical_alert_title: "गंभीर चेतावनी सक्रिय",
            storm_alert_banner: "भारी बारिश की संभावना। देखने के लिए टैप करें।",
            back_btn: "वापस",
            home_btn: "मुख्यपृष्ठ",
            scan_header: "फसल निदान",
            scan_ready_lbl: "पत्ती का विश्लेषण करने के लिए तैयार",
            scan_tip: "अपलोड करने, कैमरा चालू करने या नमूना पत्ती का उपयोग करने के लिए क्लिक करें।",
            quick_test_lbl: "त्वरित परीक्षण पत्तियां:",
            disease_blight_name: "झुलसा रोग (ब्लाइट)",
            disease_rust_name: "रस्ट (तांबा रोग)",
            disease_healthy_name: "स्वस्थ पत्ती",
            camera_ctrl: "कैमरा",
            analyze_ctrl: "फसल विश्लेषण",
            upload_ctrl: "अपलोड",
            result_header: "एआई निदान परिणाम",
            confidence_lbl: "सटीकता:",
            risk_severity_lbl: "जोखिम की गंभीरता:",
            action_plan_lbl: "निवारक कार्य योजना",
            verification_lbl: "डेटा स्रोत सत्यापन",
            save_ack_lbl: "सलाह स्वीकार करें और सहेजें",
            voice_header: "आवाज सहायक",
            voice_status_tap: "माइक दबाएं और प्रश्न पूछें",
            voice_welcome: "नमस्कार! मैं आपका गगन कृषि सहायक हूं। हिंदी, मराठी या अंग्रेजी में कुछ भी पूछें (जैसे, 'सोयाबीन झुलसा रोग उपचार', 'नागपुर का मौसम आज')",
            suggested_lbl: "सुझाए गए प्रश्न:",
            suggest_1: "सोयाबीन पत्ती रोग का उपाय",
            suggest_2: "नागपुर मिट्टी की नमी",
            suggest_3: "क्या आज बारिश की संभावना है?",
            dismiss_btn: "खारिज करें",
            risk_alert_header: "जोखिम चेतावनी",
            storm_alert_title_text: "भारी बारिश और तूफान की चेतावनी",
            nagpur_region: "नागपुर क्षेत्र",
            risk_lbl: "जोखिम:",
            risk_crit: "गंभीर",
            storm_alert_desc_text: "आईएमडी उपग्रह रडार अगले 2 घंटों के भीतर भारी वर्षा (+45 मिमी/घंटा) का अनुमान लगाता है। मिट्टी में पानी की संतृप्ति वर्तमान में 89% है, जिससे जड़ों के गलने का उच्च जोखिम है।",
            immediate_action_lbl: "तत्काल कार्य योजना",
            ack_mute_lbl: "स्वीकार करें और म्यूट करें",
            nav_home: "होम",
            nav_diagnose: "निदान",
            nav_voice: "वॉइस एआई",
            sidebar_brand_title: "गगन इंटेल",
            menu_overview: "अवलोकन",
            menu_gis: "सैटेलाइट जीआईएस",
            menu_analytics: "विश्लेषण",
            menu_control: "नियंत्रण कक्ष",
            menu_schemes: "सरकारी योजनाएं",
            status_online: "सिस्टम: ऑनलाइन",
            page_overview_title: "कृषि-इंटेलिजेंस अवलोकन",
            page_overview_subtitle: "वास्तविक समय के संकेतक और अंतरिक्ष-से-खेत समाधान विश्लेषण।",
            stat_active_alerts: "सक्रिय चेतावनियां",
            stat_avg_ndvi: "औसत एनडीवीआई सूचकांक",
            stat_soil_moisture: "मिट्टी की संतृप्ति",
            project_abstract_title: "परियोजना सारांश और कार्यप्रणाली",
            project_abstract_text: "यह समाधान इसरो भुवन भू-स्थानिक मंच से वास्तविक समय के उपग्रह चित्र संकेतकों (एनडीवीआई, एनडीडब्ल्यूआई, थर्मल सिग्नेचर) को हाइपर-लोकल खेतों के आईओटी सेंसर डेटा (मिट्टी की नमी, तापमान, रासायनिक एनपीके) के साथ एकीकृत करता है। जीरो-शॉट एआई रीजनिंग मॉडल (लामा-3 और जेमिनी एपीआई) और क्लाइंट-साइड कंप्यूटर विजन आधारित पत्ती रोग वर्गीकरण (YOLOv11) का उपयोग करके, गगन तंत्र छोटे किसानों को समय रहते चेतावनी अलर्ट, निवारक क्रियाएं और बहुभाषी ऑडियो सलाह प्रदान करता है ताकि फसल के नुकसान को कम किया जा सके।",
            team_credits_title: "गगन तंत्र टीम प्रोफाइल",
            page_gis_title: "इसरो भुवन सैटेलाइट जीआईएस व्यूअर",
            page_gis_subtitle: "कृषि क्षेत्रों के लिए भू-स्थानिक ग्रिड सूचकांक का विस्तृत दृश्य।",
            gis_connected: "भुवन पोर्टल कनेक्टेड",
            layer_ndvi: "एनडीवीआई (वनस्पति)",
            layer_moisture: "मिट्टी की नमी",
            layer_thermal: "थर्मल सूचकांक",
            legend_title: "सूचकांक पैमाना",
            legend_min: "0.0 (तनाव)",
            legend_mid: "0.5 (मध्यम)",
            legend_max: "1.0 (स्वस्थ)",
            gis_analysis_header: "ग्रिड निदान",
            gis_lbl_coord: "समन्वय ग्रिड",
            gis_lbl_crop: "फसल संदर्भ",
            soybean_cotton: "सोयाबीन/कपास",
            gis_lbl_ndvi: "औसत एनडीवीआई",
            gis_lbl_pass: "पिछला उपग्रह पास",
            pass_date: "07 जुलाई, 2026",
            timeline_lbl: "उपग्रह इतिहास",
            today_tick: "आज",
            gis_ai_insight: "एआई अंतर्दृष्टि: वनस्पति घनत्व स्थिर है। जल जमाव वाले निचले क्षेत्रों में जल स्तर ऊंचा है, जल निकासी की तत्काल निगरानी की आवश्यकता है।",
            page_charts_title: "टेलीमेट्री सेंसर विश्लेषण",
            page_charts_subtitle: "वास्तविक समय आईओटी सेंसर नोड लॉग और भविष्यवाणियां।",
            moisture_temp_chart_title: "मिट्टी की नमी और तापमान का रुझान",
            moisture_temp_chart_subtitle: "हाइपर-लोकल रीडिंग और बारिश के पूर्वानुमान का संयोजन।",
            npk_chart_title: "एनपीके मैक्रोन्यूट्रिएंट्स सांद्रता (PPM)",
            npk_chart_subtitle: "स्पेक्ट्रोस्कोपिक मिट्टी विश्लेषण आउटपुट।",
            sensor_1_lbl: "आईओटी नोड 1 (उत्तरी खेत) - ऑनलाइन",
            sensor_2_lbl: "आईओटी नोड 2 (दक्षिणी खेत) - ऑनलाइन",
            page_control_title: "कृषि-इंटेलिजेंस नियंत्रण कक्ष",
            page_control_subtitle: "पर्यावरणीय विसंगतियों को इंजेक्ट करें और फ्यूजन स्टैक को कैलिब्रेट करें।",
            anomaly_injector_title: "जोखिम चेतावनी इंजेक्टर",
            anomaly_injector_desc: "किसान मोबाइल ऐप पर सीधे चेतावनी भेजने के लिए पर्यावरणीय विसंगतियों का अनुकरण करें।",
            storm_trigger_title: "संवहनी वर्षा (तूफान)",
            storm_trigger_desc: "भारी बारिश की चेतावनी और गीली मिट्टी के सेंसर का अनुकरण करता है",
            trigger_btn: "चेतावनी सक्रिय करें",
            drought_trigger_title: "अत्यधिक गर्मी और सूखा",
            drought_trigger_desc: "नमी की कमी और सूखी मिट्टी के तनाव की चेतावनी का अनुकरण करता है",
            pest_trigger_title: "टिड्डी दल के प्रकोप की चेतावनी",
            pest_trigger_desc: "विजुअल एआई डेटा के आधार पर टिड्डी दलों के संचलन की रिपोर्ट का अनुकरण करता है",
            clear_trigger_title: "सभी सक्रिय चेतावनियां साफ करें",
            clear_trigger_desc: "सिस्टम को सामान्य संचालन में पुनर्स्थापित करता है",
            clear_btn: "चेतावनी साफ करें",
            hyperparameters_title: "जीरो-शॉट एआई ट्यूनिंग",
            hyperparameters_desc: "मॉडल संवेदनशीलता और विश्वास मापदंडों को कैलिब्रेट करें।",
            model_sensitivity_lbl: "निर्णय संवेदनशीलता",
            model_cutoff_lbl: "विश्वास सीमा",
            model_temp_lbl: "एलएलएम रचनात्मकता तापमान",
            fusion_status_lbl: "एकीकृत स्टैक स्थिति",
            page_schemes_title: "प्रधानमंत्री कृषि योजनाएं",
            page_schemes_subtitle: "केंद्रीकृत सरकारी नीतियां, वित्तीय सहायता और फसल बीमा खोज।",
            chip_all: "सभी योजनाएं",
            chip_insurance: "फसल बीमा",
            chip_subsidy: "सब्सिडी और लाभ",
            chip_irrigation: "सिंचाई और मिट्टी",
            footer_team_header: "गगन तंत्र टीम के सदस्य",
            leader_role: "नेता",
            footer_tech_header: "कृषि-इंटेलिजेंस टेक्नोलॉजी स्टैक",
            footer_copyright: "© 2026 टीम गगन तंत्र। भारतीय अंतरिक्ष हैकाथॉन 2026 के लिए निर्मित।"
        },
        mr: {
            team_label: "संघ:",
            header_title: "भारतीय अंतराळ हॅकाथॉन २०२६",
            header_subtitle: "एआई-संचलित कृषी उपाय — झिरो-शॉट हायपर-लोकल पीक जीवन सहाय्यक",
            leader_label: "प्रमुख:",
            phone_section_tag: "शेतकरी मोबाईल ॲप",
            app_title: "गगन कृषी",
            phone_location: "नागपूर, महाराष्ट्र",
            phone_village: "ग्राम वॉर्ड: कळमेश्वर",
            phone_weather_desc: "अंशत: ढगाळ",
            health_score_lbl: "पीक आरोग्य गुण",
            risk_level_lbl: "सक्रिय जोखीम पातळी",
            risk_med: "मध्यम",
            risk_high: "गंभीर",
            risk_stable_sub: "हवामान स्थिती सामान्य",
            btn_scan_title: "पीक पान स्कॅन करा",
            btn_scan_desc: "एआय कॅमेऱ्याद्वारे रोगांचे निदान करा",
            btn_voice_title: "व्हॉइस असिस्टंटला विचारा",
            btn_voice_desc: "बहुभाषिक व्हॉइस सल्ला व मार्गदर्शन",
            btn_reports_title: "हायपर-लोकल डेटा पहा",
            btn_reports_desc: "माती, ओलावा आणि एनडीव्हीआय अहवाल",
            critical_alert_title: "गंभीर चेतावणी सक्रिय",
            storm_alert_banner: "मुसळधार पावसाचा अंदाज. पाहण्यासाठी टॅप करा.",
            back_btn: "मागे",
            home_btn: "मुख्यपृष्ठ",
            scan_header: "पीक रोगनिदान",
            scan_ready_lbl: "पानाचे विश्लेषण करण्यासाठी सज्ज",
            scan_tip: "अपलोड करण्यासाठी, कॅमेरा सुरू करण्यासाठी किंवा नमुना पानावरील रोगाची चाचणी करण्यासाठी खाली क्लिक करा.",
            quick_test_lbl: "त्वरित चाचणी पाने:",
            disease_blight_name: "करपा रोग (ब्लाइट)",
            disease_rust_name: "तांबेरा रोग (रस्ट)",
            disease_healthy_name: "निरोगी पान",
            camera_ctrl: "कॅमेरा",
            analyze_ctrl: "पीक विश्लेषण",
            upload_ctrl: "अपलोड",
            result_header: "एआय रोगनिदान निकाल",
            confidence_lbl: "विश्वासार्हता:",
            risk_severity_lbl: "जोखीम तीव्रता:",
            action_plan_lbl: "प्रतिबंधात्मक कृती योजना",
            verification_lbl: "डेटा स्त्रोत पडताळणी",
            save_ack_lbl: "सल्ला जतन आणि कबूल करा",
            voice_header: "व्हॉइस असिस्टंट",
            voice_status_tap: "माइक टॅप करा आणि प्रश्न विचारा",
            voice_welcome: "नमस्कार! मी तुमचा गगन कृषी सहाय्यक आहे. मराठी, हिंदी किंवा इंग्रजीत काहीही विचारा (उदा. 'सोयाबीन करपा रोग उपाय', 'नागपूरचे हवामान आज')",
            suggested_lbl: "सुचवलेले प्रश्न:",
            suggest_1: "सोयाबीन पानावरील रोगाचा उपाय",
            suggest_2: "नागपूर मातीतील ओलावा",
            suggest_3: "आज पाऊस पडण्याची शक्यता आहे का?",
            dismiss_btn: "रद्द करा",
            risk_alert_header: "जोखीम चेतावणी",
            storm_alert_title_text: "मुसळधार पाऊस आणि वादळाचा इशारा",
            nagpur_region: "नागपूर परिसर",
            risk_lbl: "जोखीम:",
            risk_crit: "गंभीर",
            storm_alert_desc_text: "आयएमडी उपग्रह रडार पुढील २ तासांत मुसळधार पावसाचा (+४५ मिमी/तास) अंदाज वर्तवतो. सध्या मातीतील पाण्याचे प्रमाण ८९% असून, मुळांमध्ये पाणी साठण्याचा मोठा धोका आहे.",
            immediate_action_lbl: "तात्काळ कृती योजना",
            ack_mute_lbl: "मान्यता द्या आणि म्यूट करा",
            nav_home: "होम",
            nav_diagnose: "निदान",
            nav_voice: "व्हॉइस एआय",
            sidebar_brand_title: "गगन इंटेल",
            menu_overview: "आढावा",
            menu_gis: "सॅटेलाइट जीआईएस",
            menu_analytics: "विश्लेषण",
            menu_control: "नियंत्रण कक्ष",
            menu_schemes: "सरकारी योजना",
            status_online: "सिस्टम: ऑनलाईन",
            page_overview_title: "कृषी-इंटेलिजन्स आढावा",
            page_overview_subtitle: "रिअल-टाइम निर्देशके आणि सॅटेलाइट-टू-फार्म उपाय विश्लेषण.",
            stat_active_alerts: "सक्रिय चेतावणी",
            stat_avg_ndvi: "सरासरी NDVI निर्देशांक",
            stat_soil_moisture: "मातीचे संपृक्तता",
            project_abstract_title: "प्रकल्प सारांश आणि पद्धती",
            project_abstract_text: "हे सोल्यूशन इस्त्रो भुवन जिओस्पेशियल प्लॅटफॉर्मवरून रिअल-टाइम सॅटेलाइट इमेज निर्देशकांना (NDVI, NDWI, थर्मल सिग्नेचर) हायपर-लोकल शेतातील आयओटी सेन्सर डेटासह (मातीचा ओलावा, तापमान, रासायनिक NPK) एकत्रित करते. झिरो-शॉट एआय रिझनिंग मॉडेल (Llama-3 आणि Gemini API) आणि क्लाइंट-साइड कॉम्प्युटर व्हिजन आधारित पानांच्या रोगाचे वर्गीकरण (YOLOv11) वापरून, गगन तंत्र लहान शेतकऱ्यांना वेळेवर चेतावणी अलर्ट, प्रतिबंधात्मक कृती आणि बहुभाषिक ऑडिओ सल्ला प्रदान करते.",
            team_credits_title: "गगन तंत्र संघ प्रोफाईल",
            page_gis_title: "इस्रो भुवन सॅटेलाइट जीआयएस व्ह्यूअर",
            page_gis_subtitle: "कृषी क्षेत्रांसाठी जिओस्पेशिअल ग्रिड निर्देशांकाचे तपशीलवार दृश्य.",
            gis_connected: "भुवन पोर्टल कनेक्टेड",
            layer_ndvi: "NDVI (वनस्पती)",
            layer_moisture: "मातीचा ओलावा",
            layer_thermal: "थर्मल निर्देशांक",
            legend_title: "निर्देशांक स्केल",
            legend_min: "०.० (तणाव)",
            legend_mid: "०.५ (मध्यम)",
            legend_max: "१.० (निरोगी)",
            gis_analysis_header: "ग्रिड रोगनिदान",
            gis_lbl_coord: "अक्षांश-रेखांश ग्रिड",
            gis_lbl_crop: "पीक संदर्भ",
            soybean_cotton: "सोयाबीन/कापूस",
            gis_lbl_ndvi: "सरासरी NDVI",
            gis_lbl_pass: "शेवटचा सॅटेलाइट पास",
            pass_date: "०७ जुलै, २०२६",
            timeline_lbl: "सॅटेलाइट इतिहास",
            today_tick: "आज",
            gis_ai_insight: "एआय अंतर्दृष्टी: वनस्पती घनता स्थिर आहे. सखल भागातील ओलावा जास्त असून पाण्याचा निचरा कमी आहे, निचरा देखरेख आवश्यक आहे.",
            page_charts_title: "टेलीमेट्री सेन्सर विश्लेषण",
            page_charts_subtitle: "रिअल-टाइम आयओटी सेन्सर नोड लॉग आणि अंदाज.",
            moisture_temp_chart_title: "मातीचा ओलावा आणि तापमान कल",
            moisture_temp_chart_subtitle: "हायपर-लोकल रीडिंग आणि पावसाचा अंदाज एकत्रित.",
            npk_chart_title: "NPK मॅक्रोन्यूट्रिएंट्स प्रमाण (PPM)",
            npk_chart_subtitle: "स्पेक्ट्रोस्कोपिक माती विश्लेषण निकाल.",
            sensor_1_lbl: "आयओटी नोड १ (उत्तर शेत) - ऑनलाईन",
            sensor_2_lbl: "आयओटी नोड २ (दक्षिण शेत) - ऑनलाईन",
            page_control_title: "कृषी-इंटेलिजन्स नियंत्रण कक्ष",
            page_control_subtitle: "पर्यावरणीय विसंगती इंजेक्ट करा आणि फ्यूजन स्टॅक कॅलिब्रेट करा.",
            anomaly_injector_title: "जोखीम चेतावणी इंजेक्टर",
            anomaly_injector_desc: "शेतकरी मोबाईल ॲपवर थेट चेतावणी पाठवण्यासाठी पर्यावरणीय विसंगतींचे अनुकरण करा.",
            storm_trigger_title: "मुसळधार पाऊस (वादळ)",
            storm_trigger_desc: "मुसळधार पावसाचा इशारा आणि ओल्या मातीचे लॉग्सचे अनुकरण करते",
            trigger_btn: "इशारा सक्रिय करा",
            drought_trigger_title: "अत्यंत उष्णता आणि दुष्काळ",
            drought_trigger_desc: "ओलावा कमी होणे आणि कोरड्या मातीच्या ताणाची चेतावणी अनुकरण करते",
            pest_trigger_title: "टोळधाडीच्या प्रादुर्भावाचा इशारा",
            pest_trigger_desc: "व्हिज्युअल एआय डेटाच्या आधारे टोळधाडीच्या हालचालींच्या अहवालाचे अनुकरण करते",
            clear_trigger_title: "सर्व सक्रिय इशारे रद्द करा",
            clear_trigger_desc: "सिस्टम सामान्य स्वरूपात आणते",
            clear_btn: "इशारे रद्द करा",
            hyperparameters_title: "झिरो-शॉट एआय ट्यूनिंग",
            hyperparameters_desc: "न्यूरल मॉडेल्स आणि आत्मविश्वास पॅरामीटर्स कॅलिब्रेट करा.",
            model_sensitivity_lbl: "निर्णय संवेदनशीलता",
            model_cutoff_lbl: "विश्वास मर्यादा",
            model_temp_lbl: "LLM क्रिएटिव्हिटी तापमान",
            fusion_status_lbl: "एकीकृत स्टॅक स्थिती",
            page_schemes_title: "पंतप्रधान कृषी योजना",
            page_schemes_subtitle: "केंद्रीकृत सरकारी धोरणे, आर्थिक सहाय्य आणि पीक विमा शोध.",
            chip_all: "सर्व योजना",
            chip_insurance: "पीक विमा",
            chip_subsidy: "अनुदान आणि लाभ",
            chip_irrigation: "सिंचन आणि माती",
            footer_team_header: "गगन तंत्र संघाचे सदस्य",
            leader_role: "प्रमुख",
            footer_tech_header: "कृषी-इंटेलिजन्स टेक्नॉलॉजी स्टॅक",
            footer_copyright: "© २०२६ संघ गगन तंत्र. भारतीय अंतराळ हॅकाथॉन २०२६ साठी निर्मित।"
        }
    };

    // Multi-Language Government Schemes
    const schemesData = {
        en: [
            { title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)", category: "insurance", desc: "Yield-based crop insurance scheme protecting farmers against natural risks (drought, flood, pests) from pre-sowing to post-harvest.", benefits: "Low premium rates: 2.0% for Kharif, 1.5% for Rabi crops." },
            { title: "PM-KISAN Samman Nidhi", category: "subsidy", desc: "Direct Income Support scheme providing direct financial assistance to all landholding farmer families.", benefits: "Direct transfer of ₹6,000 per year in three equal installments of ₹2,000." },
            { title: "Soil Health Card Scheme", category: "irrigation", desc: "Assists State Governments to issue soil cards detailing chemical NPK health parameters and recommendations.", benefits: "Free soil testing card every 3 years. Helps farmers optimize chemical fertilizer dosage." },
            { title: "Per Drop More Crop (PDMC)", category: "irrigation", desc: "Focuses on water use efficiency at the farm level through micro-irrigation technologies like drip and sprinklers.", benefits: "Subsidies ranging from 45% to 55% for installing drip irrigation kits." }
        ],
        hi: [
            { title: "प्रधानमंत्री फसल बीमा योजना (PMFBY)", category: "insurance", desc: "फसल बीमा योजना जो किसानों को बुवाई से लेकर कटाई के बाद तक प्राकृतिक जोखिमों (सूखा, बाढ़, कीट) से बचाती है।", benefits: "कम प्रीमियम दरें: खरीफ के लिए 2.0%, रबी फसलों के लिए 1.5%।" },
            { title: "पीएम-किसान सम्मान निधि", category: "subsidy", desc: "सभी भूमिधारक किसान परिवारों को सीधे वित्तीय सहायता प्रदान करने वाली प्रत्यक्ष आय सहायता योजना।", benefits: "प्रति वर्ष ₹6,000 का सीधा हस्तांतरण ₹2,000 की तीन समान किस्तों में।" },
            { title: "मृदा स्वास्थ्य कार्ड योजना", category: "irrigation", desc: "रासायनिक एनपीके स्वास्थ्य मापदंडों और सिफारिशों का विवरण देने वाले मृदा कार्ड जारी करने में सहायता करती है।", benefits: "हर 3 साल में मुफ्त मिट्टी परीक्षण कार्ड। किसानों को उर्वरक खुराक अनुकूलित करने में मदद करता है।" },
            { title: "प्रति बूंद अधिक फसल (PDMC)", category: "irrigation", desc: "ड्रिप और स्प्रिंकलर जैसी सूक्ष्म सिंचाई प्रौद्योगिकियों के माध्यम से कृषि स्तर पर जल उपयोग दक्षता पर ध्यान केंद्रित करता है।", benefits: "ड्रिप सिंचाई किट स्थापित करने के लिए 45% से 55% तक की सब्सिडी।" }
        ],
        mr: [
            { title: "पंतप्रधान पीक विमा योजना (PMFBY)", category: "insurance", desc: "पेरणीपूर्व ते काढणीपश्चात नैसर्गिक जोखमींपासून (दुष्काळ, पूर, कीड) शेतकऱ्यांचे संरक्षण करणारी पीक विमा योजना.", benefits: "कमी प्रीमियम दर: खरीप पिकांसाठी २.०%, रब्बी पिकांसाठी १.५%." },
            { title: "पीएम-किसान सन्मान निधी", category: "subsidy", desc: "सर्व जमीनधारक शेतकरी कुटुंबांना थेट आर्थिक सहाय्य देणारी थेट उत्पन्न सहाय्य योजना.", benefits: "दरवर्षी ₹६,००० चे थेट हस्तांतरण ₹२,००० च्या तीन समान हप्त्यांमध्ये." },
            { title: "मृदा आरोग्य पत्रिका योजना", category: "irrigation", desc: "एनपीके रासायनिक आरोग्य आणि खत शिफारसींचा तपशील देणारे सॉईल हेल्थ कार्ड मिळवण्यास मदत करते.", benefits: "दर ३ वर्षांनी मोफत माती तपासणी. खतांचा संतुलित वापर करण्यास प्रोत्साहन." },
            { title: "प्रति थेंब अधिक पीक (PDMC)", category: "irrigation", desc: "ठिबक आणि तुषार सिंचन यांसारख्या सूक्ष्म सिंचन तंत्रज्ञानाद्वारे शेती स्तरावर पाण्याच्या कार्यक्षम वापरावर लक्ष केंद्रित करते.", benefits: "ठिबक सिंचन संच बसवण्यासाठी ४५% ते ५५% पर्यंत अनुदान." }
        ]
    };

    // Crop Disease Advisories in multiple languages
    const advisories = {
        blight: {
            en: {
                disease: "Leaf Blight (Cercospora)",
                confidence: "92%",
                severity: "HIGH",
                fillWidth: "90%",
                icon: "fa-shield-virus",
                steps: [
                    "Apply copper fungicide (e.g. Copper Oxychloride 50 WP) at 2.5g/L water within 24 hours.",
                    "Prune infected leaves from ground level to restrict spore splashing.",
                    "Avoid overhead sprinkler irrigation to keep the foliage dry.",
                    "Ensure proper field drainage to avoid root rot complications."
                ]
            },
            hi: {
                disease: "लीफ ब्लाइट (झुलसा रोग)",
                confidence: "92%",
                severity: "गंभीर",
                fillWidth: "90%",
                icon: "fa-shield-virus",
                steps: [
                    "24 घंटे के भीतर 2.5 ग्राम प्रति लीटर पानी में कॉपर फफूंदनाशी (जैसे कॉपर ऑक्सीक्लोराइड 50 डब्ल्यूपी) का छिड़काव करें।",
                    "बीजाणुओं को फैलने से रोकने के लिए जमीन के स्तर से संक्रमित पत्तियों की छंटाई करें।",
                    "पत्तियों को सूखा रखने के लिए फव्वारे से सिंचाई करने से बचें।",
                    "जड़ सड़न की समस्याओं से बचने के लिए खेत में उचित जल निकासी सुनिश्चित करें।"
                ]
            },
            mr: {
                disease: "करपा रोग (लीफ ब्लाइट)",
                confidence: "92%",
                severity: "गंभीर",
                fillWidth: "90%",
                icon: "fa-shield-virus",
                steps: [
                    "२४ तासांच्या आत २.५ ग्रॅम प्रति लीटर पाण्यात कॉपर बुरशीनाशक मिसळून फवारणी करावी.",
                    "रोगाचा प्रादुर्भाव रोखण्यासाठी जमिनीलगतची बाधित पाने छाटून टाकावीत.",
                    "पाने कोरडी ठेवण्यासाठी तुषार सिंचन किंवा पाण्याचा शिडकाव टाळावा.",
                    "मुळकुजव्या रोखण्यासाठी शेतात पाण्याचा निचरा योग्य राहील याची काळजी घ्यावी."
                ]
            }
        },
        rust: {
            en: {
                disease: "Soybean Rust (Phakopsora)",
                confidence: "88%",
                severity: "HIGH",
                fillWidth: "85%",
                icon: "fa-biohazard",
                steps: [
                    "Spray sulfur-based fungicide or Triadimefon at 1.5g/L water at first sign of rust pustules.",
                    "Ensure row spacing is wide enough for solar penetration and wind flow.",
                    "Implement crop rotation with non-host crops (e.g. maize) next season.",
                    "Check neighboring fields; rust spores are highly wind-borne."
                ]
            },
            hi: {
                disease: "सोयाबीन रस्ट (तांबा रोग)",
                confidence: "88%",
                severity: "गंभीर",
                fillWidth: "85%",
                icon: "fa-biohazard",
                steps: [
                    "तांबा रोग के पहले लक्षण दिखने पर 1.5 ग्राम प्रति लीटर पानी में सल्फर आधारित फफूंदनाशी या ट्रायडेमेफोन का छिड़काव करें।",
                    "धूप और हवा के प्रवाह के लिए पंक्तियों के बीच पर्याप्त दूरी सुनिश्चित करें।",
                    "अगले सीजन में गैर-मेजबान फसलों (जैसे मक्का) के साथ फसल चक्र अपनाएं।",
                    "पड़ोसी खेतों की जाँच करें; रस्ट बीजाणु अत्यधिक हवा से फैलते हैं।"
                ]
            },
            mr: {
                disease: "सोयाबीन तांबेरा रोग (रस्ट)",
                confidence: "८८%",
                severity: "गंभीर",
                fillWidth: "85%",
                icon: "fa-biohazard",
                steps: [
                    "तांबेरा रोगाचे पहिले ठिपके दिसताच १.५ ग्रॅम प्रति लीटर पाण्यात सल्फरयुक्त बुरशीनाशक फवारावे.",
                    "सूर्यप्रकाश आणि हवा खेळती राहण्यासाठी पिकाच्या ओळींमध्ये पुरेसे अंतर ठेवा.",
                    "पुढील हंगामात मक्यासारख्या इतर पिकांची फेरपालट करावी.",
                    "शेजारील शेतांचे निरीक्षण करा; तांबेराचे बीजाणू वाऱ्यामुळे वेगाने पसरतात."
                ]
            }
        },
        healthy: {
            en: {
                disease: "Healthy Foliage Detected",
                confidence: "97%",
                severity: "NONE",
                fillWidth: "15%",
                icon: "fa-circle-check",
                steps: [
                    "No active disease signs detected. Crop health score is optimal.",
                    "Maintain standard irrigation scheduling (keep moisture between 65-80%).",
                    "Perform routine weed control to prevent minor pest breeding sites.",
                    "Submit weekly visual scans to maintain proactive health logs."
                ]
            },
            hi: {
                disease: "स्वस्थ पत्ती पाई गई",
                confidence: "97%",
                severity: "सामान्य",
                fillWidth: "15%",
                icon: "fa-circle-check",
                steps: [
                    "कोई सक्रिय रोग लक्षण नहीं मिले। फसल स्वास्थ्य का स्तर उत्तम है।",
                    "सामान्य सिंचाई कार्यक्रम जारी रखें (नमी 65-80% के बीच रखें)।",
                    "छोटे कीटों के प्रजनन स्थलों को रोकने के लिए नियमित रूप से खरपतवार नियंत्रण करें।",
                    "सक्रिय स्वास्थ्य रिकॉर्ड बनाए रखने के लिए साप्ताहिक रूप से पत्ती का स्कैन भेजें।"
                ]
            },
            mr: {
                disease: "निरोगी पान आढळले",
                confidence: "९७%",
                severity: "सामान्य",
                fillWidth: "15%",
                icon: "fa-circle-check",
                steps: [
                    "कोणत्याही रोगाची लक्षणे आढळली नाहीत. पिकाचे आरोग्य उत्तम आहे.",
                    "नियमित पाणी देणे सुरू ठेवा (मातीतील ओलावा ६५-८०% च्या दरम्यान ठेवा).",
                    "कीटकांचा प्रादुर्भाव रोखण्यासाठी वेळेवर तणनियंत्रण करावे.",
                    "आरोग्य नोंदी अद्ययावत ठेवण्यासाठी दर आठवड्याला पाण्याचे फोटो स्कॅन करा."
                ]
            }
        }
    };

    // ------------------------------------------
    // DYNAMIC TIME FOR PHONE
    // ------------------------------------------
    function updatePhoneTime() {
        const timeEl = document.getElementById("live-phone-time");
        if (timeEl) {
            const now = new Date();
            let hours = now.getHours().toString().padStart(2, '0');
            let minutes = now.getMinutes().toString().padStart(2, '0');
            timeEl.textContent = `${hours}:${minutes}`;
        }
    }
    updatePhoneTime();
    setInterval(updatePhoneTime, 60000);

    // ------------------------------------------
    // TRANSLATION ENGINE LOGIC
    // ------------------------------------------
    function translateApp(lang) {
        state.language = lang;

        // Swaps all data-translate elements
        document.querySelectorAll("[data-translate]").forEach(el => {
            const key = el.getAttribute("data-translate");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Sync selectors
        document.getElementById("web-lang-select").value = lang;
        document.getElementById("app-lang-select").value = lang;

        // Re-render schemes
        renderSchemes();
        
        // Update Chart Labels
        updateChartsLanguage();

        // Update active GIS details view text values
        drawSatelliteGISMap();

        // If alert screen is active, refresh texts
        if (state.activeAlert) {
            triggerAlert(state.activeAlert);
        }
    }

    document.getElementById("web-lang-select").addEventListener("change", (e) => {
        translateApp(e.target.value);
    });

    document.getElementById("app-lang-select").addEventListener("change", (e) => {
        translateApp(e.target.value);
    });

    // ------------------------------------------
    // MULTI-PAGE ROUTER (Web Dashboard)
    // ------------------------------------------
    const pages = {
        "page-overview": document.getElementById("page-overview"),
        "page-gis": document.getElementById("page-gis"),
        "page-charts": document.getElementById("page-charts"),
        "page-control": document.getElementById("page-control"),
        "page-schemes": document.getElementById("page-schemes")
    };

    const sideMenuItems = document.querySelectorAll(".side-menu-item");

    function showPage(pageId) {
        state.activePage = pageId;

        // Hide all pages
        Object.values(pages).forEach(p => p.classList.remove("active"));
        sideMenuItems.forEach(item => item.classList.remove("active"));

        // Show page and button active
        const targetPage = document.getElementById(pageId);
        const targetBtn = document.querySelector(`.side-menu-item[data-page="${pageId}"]`);

        if (targetPage && targetBtn) {
            targetPage.classList.add("active");
            targetBtn.classList.add("active");
        }

        // Draw maps when entering GIS page
        if (pageId === "page-gis") {
            setTimeout(drawSatelliteGISMap, 100);
        }
    }

    sideMenuItems.forEach(item => {
        item.addEventListener("click", () => {
            const pageId = item.getAttribute("data-page");
            showPage(pageId);
        });
    });

    // Initialize Page
    showPage("page-overview");

    // ------------------------------------------
    // PHONE ROUTING (Farmer App Simulator)
    // ------------------------------------------
    const screens = {
        home: document.getElementById("screen-home"),
        scan: document.getElementById("screen-scan"),
        result: document.getElementById("screen-result"),
        voice: document.getElementById("screen-voice"),
        alert: document.getElementById("screen-alert")
    };

    const navItems = {
        home: document.getElementById("nav-home-btn"),
        scan: document.getElementById("nav-scan-btn"),
        voice: document.getElementById("nav-voice-btn")
    };

    function showScreen(screenKey) {
        Object.values(screens).forEach(screen => screen.classList.remove("active"));
        if (screens[screenKey]) {
            screens[screenKey].classList.add("active");
        }

        // Highlight navigation
        Object.values(navItems).forEach(item => item.classList.remove("active"));
        if (screenKey === "home" && navItems.home) navItems.home.classList.add("active");
        if (screenKey === "scan" && navItems.scan) navItems.scan.classList.add("active");
        if (screenKey === "voice" && navItems.voice) navItems.voice.classList.add("active");
        if (screenKey === "result" && navItems.scan) navItems.scan.classList.add("active");
        if (screenKey === "alert" && navItems.home) navItems.home.classList.add("active");

        if (screenKey !== "scan") {
            stopWebcam();
        }
    }

    // Bind navigations
    document.getElementById("btn-goto-scan").addEventListener("click", () => showScreen("scan"));
    document.getElementById("btn-goto-voice").addEventListener("click", () => showScreen("voice"));
    document.getElementById("btn-goto-reports").addEventListener("click", () => {
        showPage("page-charts");
        showScreen("home");
    });
    
    document.getElementById("btn-scan-back").addEventListener("click", () => showScreen("home"));
    document.getElementById("btn-result-back").addEventListener("click", () => showScreen("home"));
    document.getElementById("btn-voice-back").addEventListener("click", () => showScreen("home"));
    document.getElementById("btn-alert-back").addEventListener("click", () => showScreen("home"));
    document.getElementById("btn-result-ack").addEventListener("click", () => {
        showScreen("home");
        alert(state.language === "hi" ? "सलाह स्वीकार कर ली गई और ऑफ़लाइन लॉग में सहेजा गया।" : 
             (state.language === "mr" ? "सल्ला स्वीकार केला आणि ऑफलाइन लॉगमध्ये जतन केला." : "Advisory acknowledged and saved to offline log."));
    });

    navItems.home.addEventListener("click", () => showScreen("home"));
    navItems.scan.addEventListener("click", () => showScreen("scan"));
    navItems.voice.addEventListener("click", () => showScreen("voice"));

    // ------------------------------------------
    // CROP SCAN & ANALYSIS
    // ------------------------------------------
    const videoFeed = document.getElementById("webcam-feed");
    const capturedCanvas = document.getElementById("captured-canvas");
    const cameraPlaceholder = document.getElementById("camera-placeholder");
    const toggleCameraBtn = document.getElementById("btn-toggle-camera");
    const laserLine = document.getElementById("scan-laser-line");
    let stream = null;

    async function startWebcam() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            videoFeed.srcObject = stream;
            videoFeed.classList.remove("hidden");
            cameraPlaceholder.classList.add("hidden");
            capturedCanvas.classList.add("hidden");
            toggleCameraBtn.querySelector("span").textContent = state.language === "hi" ? "बंद करें" : (state.language === "mr" ? "बंद करा" : "Stop Cam");
        } catch (err) {
            console.error("Camera access failed:", err);
            alert(state.language === "hi" ? "कैमरा खोलने में असमर्थ। कृपया 'त्वरित परीक्षण पत्तियां' का उपयोग करें।" : "Camera access unavailable. Use suggested test leaves.");
        }
    }

    function stopWebcam() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        videoFeed.classList.add("hidden");
        cameraPlaceholder.classList.remove("hidden");
        toggleCameraBtn.querySelector("span").textContent = state.language === "hi" ? "कैमरा" : (state.language === "mr" ? "कॅमेरा" : "Camera");
    }

    toggleCameraBtn.addEventListener("click", () => {
        if (stream) stopWebcam();
        else startWebcam();
    });

    // Handle Quick Test Sample Leaf Clicks
    const sampleLeafBtns = document.querySelectorAll(".sample-leaf-btn");
    sampleLeafBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            stopWebcam();
            const type = btn.getAttribute("data-type");
            state.selectedSampleLeaf = type;
            sampleLeafBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            cameraPlaceholder.classList.add("hidden");
            capturedCanvas.classList.remove("hidden");
            drawMockLeaf(type);
        });
    });

    function drawMockLeaf(type) {
        const ctx = capturedCanvas.getContext("2d");
        const w = capturedCanvas.width = capturedCanvas.offsetWidth || 300;
        const h = capturedCanvas.height = capturedCanvas.offsetHeight || 200;

        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#0c0d12";
        ctx.fillRect(0, 0, w, h);

        // Draw leaf silhouette
        ctx.beginPath();
        ctx.moveTo(w / 2, h - 25);
        ctx.quadraticCurveTo(w / 2 - 70, h / 2 + 10, w / 2, 25);
        ctx.quadraticCurveTo(w / 2 + 70, h / 2 + 10, w / 2, h - 25);
        ctx.closePath();

        if (type === "blight") ctx.fillStyle = "#8a7e58";
        else if (type === "rust") ctx.fillStyle = "#8b945d";
        else ctx.fillStyle = "#2ecc71";
        ctx.fill();

        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.stroke();

        // Main vein
        ctx.beginPath(); ctx.moveTo(w / 2, h - 25); ctx.lineTo(w / 2, 30);
        ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.stroke();

        // Disease spots
        if (type === "blight") {
            ctx.fillStyle = "rgba(100, 50, 20, 0.8)";
            ctx.strokeStyle = "#e67e22";
            drawCircle(ctx, w / 2 - 20, h / 2 - 10, 12);
            drawCircle(ctx, w / 2 + 15, h / 2 + 20, 9);
            drawCircle(ctx, w / 2 - 5, h / 2 - 35, 7);
        } else if (type === "rust") {
            ctx.fillStyle = "rgba(211, 84, 0, 0.85)";
            ctx.strokeStyle = "#f39c12";
            for (let i = 0; i < 12; i++) {
                let rx = w / 2 - 30 + Math.random() * 60;
                let ry = h / 2 - 50 + Math.random() * 90;
                drawCircle(ctx, rx, ry, 3.5);
            }
        }
    }

    function drawCircle(ctx, x, y, r) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Trigger analysis
    const analyzeBtn = document.getElementById("btn-analyze-leaf");
    analyzeBtn.addEventListener("click", () => {
        if (!stream && !state.selectedSampleLeaf) {
            alert(state.language === "hi" ? "कृपया एक पत्ती चुनें या कैमरा चालू करें!" : "Please select a leaf or enable camera!");
            return;
        }

        laserLine.classList.remove("hidden");
        analyzeBtn.disabled = true;
        
        setTimeout(() => {
            laserLine.classList.add("hidden");
            analyzeBtn.disabled = false;

            let resultKey = state.selectedSampleLeaf || "blight";
            const report = advisories[resultKey][state.language];

            document.getElementById("result-disease").textContent = report.disease;
            document.getElementById("result-confidence").textContent = report.confidence;
            document.getElementById("result-severity-text").textContent = report.severity;
            
            const fillEl = document.getElementById("result-severity-fill");
            fillEl.style.width = report.fillWidth;
            fillEl.className = "fill " + (resultKey === "healthy" ? "low" : "high");

            const iconEl = document.getElementById("result-icon");
            iconEl.className = `fa-solid ${advisories[resultKey]["en"].icon} virus-icon`;

            const advContainer = document.getElementById("result-advisory");
            advContainer.innerHTML = "";
            report.steps.forEach(step => {
                const li = document.createElement("li");
                li.textContent = step;
                advContainer.appendChild(li);
            });

            showScreen("result");
        }, 1800);
    });

    // Upload image
    const uploadBtn = document.getElementById("btn-upload-file");
    const fileInput = document.getElementById("leaf-file-input");
    uploadBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            stopWebcam();
            const reader = new FileReader();
            reader.onload = function(event) {
                cameraPlaceholder.classList.add("hidden");
                capturedCanvas.classList.remove("hidden");
                const ctx = capturedCanvas.getContext("2d");
                const img = new Image();
                img.onload = function() {
                    const w = capturedCanvas.width = capturedCanvas.offsetWidth || 300;
                    const h = capturedCanvas.height = capturedCanvas.offsetHeight || 200;
                    ctx.drawImage(img, 0, 0, w, h);
                };
                img.src = event.target.result;
                state.selectedSampleLeaf = "blight";
            };
            reader.readAsDataURL(file);
        }
    });

    // ------------------------------------------
    // VOICE ASSISTANT ENGINE (Web Speech API)
    // ------------------------------------------
    const voiceMicBtn = document.getElementById("btn-voice-mic");
    const voiceStatusText = document.getElementById("voice-status-text");
    const dialogScroll = document.getElementById("dialogue-scroll-area");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isListening = false;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            isListening = true;
            voiceMicBtn.classList.add("listening");
            document.getElementById("wave-ring-1").classList.add("animate");
            document.getElementById("wave-ring-2").classList.add("animate");
            voiceStatusText.textContent = state.language === "hi" ? "सुन रहा हूँ... बोलें" : (state.language === "mr" ? "ऐकत आहे... बोला" : "Listening... Speak now");
        };

        recognition.onend = () => {
            isListening = false;
            voiceMicBtn.classList.remove("listening");
            document.getElementById("wave-ring-1").classList.remove("animate");
            document.getElementById("wave-ring-2").classList.remove("animate");
            voiceStatusText.textContent = translations[state.language].voice_status_tap;
        };

        recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            processFarmerQuery(transcript);
        };
    }

    voiceMicBtn.addEventListener("click", () => {
        if (!recognition) {
            alert("Microphone voice recognition is not supported in this browser. Please use Google Chrome or click the suggested question chips below.");
            return;
        }
        if (isListening) {
            recognition.stop();
        } else {
            recognition.lang = state.language === "hi" ? "hi-IN" : (state.language === "mr" ? "mr-IN" : "en-US");
            recognition.start();
        }
    });

    // Bind suggested chips
    const suggestionsChips = document.querySelectorAll(".suggest-chip");
    suggestionsChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const textKey = chip.getAttribute("data-translate");
            const query = translations[state.language][textKey] || chip.textContent;
            processFarmerQuery(query);
        });
    });

    function addDialogueBubble(text, sender) {
        const bubble = document.createElement("div");
        bubble.className = `dialogue-bubble ${sender}`;
        bubble.innerHTML = `<p>${text}</p>`;
        dialogScroll.appendChild(bubble);
        dialogScroll.scrollTop = dialogScroll.scrollHeight;
    }

    function speakText(text, langCode) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = langCode === "hi" ? "hi-IN" : (langCode === "mr" ? "mr-IN" : "en-US");
            window.speechSynthesis.speak(utterance);
        }
    }

    function processFarmerQuery(query) {
        addDialogueBubble(query, "user");
        const text = query.toLowerCase();
        let reply = "";
        let audioReply = "";
        const lang = state.language;

        // Keywords detection
        const isBlight = text.includes("blight") || text.includes("disease") || text.includes("peele daag") || text.includes("yellow spot") || text.includes("remedy") || text.includes("उपाय") || text.includes("करपा");
        const isMoisture = text.includes("moisture") || text.includes("soil") || text.includes("nami") || text.includes("paani") || text.includes("water") || text.includes("ओलावा") || text.includes("माती");
        const isWeather = text.includes("weather") || text.includes("rain") || text.includes("barish") || text.includes("mausam") || text.includes("paus") || text.includes("पाऊस") || text.includes("हवामान");

        if (isBlight) {
            if (lang === "hi") {
                reply = "आपकी सोयाबीन फसल में लीफ ब्लाइट (झुलसा रोग) के लक्षण लग रहे हैं। इसके उपचार के लिए कॉपर ऑक्सीक्लोराइड 2.5 ग्राम प्रति लीटर पानी में मिलाकर छिड़काव करें।";
                audioReply = "Aapkee soybean crop mein Leaf Blight kay lakshahn hain. Copper fungicide kaa chhidkaav karein.";
            } else if (lang === "mr") {
                reply = "तुमच्या सोयाबीन पिकावर करपा रोगाची लक्षणे दिसत आहेत. नियंत्रणासाठी तांब्याचे बुरशीनाशक २.५ ग्रॅम प्रति लीटर पाण्यात मिसळून फवारावे.";
                audioReply = "तुमच्या सोयाबीन पिकावर करपा रोगाची लक्षणे दिसत आहेत. तांब्याचे बुरशीनाशक फवारावे.";
            } else {
                reply = "Symptoms of Leaf Blight are detected. Recommended action: Apply copper fungicide at 2.5g per Liter within 24 hours.";
                audioReply = reply;
            }
        } 
        else if (isMoisture) {
            if (lang === "hi") {
                reply = `मिट्टी में नमी का स्तर ${state.soilMoisture}% है। स्थिति सामान्य है और आज अतिरिक्त सिंचाई की आवश्यकता नहीं है।`;
                audioReply = `Mitti mein nami kaa level ${state.soilMoisture} percent hai. Aaj sinchaai kee aavashyakta nahi hai.`;
            } else if (lang === "mr") {
                reply = `मातीतील ओलावा ${state.soilMoisture}% आहे. सध्या ओलावा चांगला आहे, आज पाणी देण्याची आवश्यकता नाही.`;
                audioReply = `मातीतील ओलावा ${state.soilMoisture} टक्के आहे. आज पाणी देण्याची आवश्यकता नाही.`;
            } else {
                reply = `Current soil moisture is ${state.soilMoisture}%. Levels are adequate. No irrigation scheduled for today.`;
                audioReply = reply;
            }
        }
        else if (isWeather) {
            if (state.activeAlert === "storm") {
                if (lang === "hi") {
                    reply = "भारी बारिश की चेतावनी! नागपुर क्षेत्र में अगले 2 घंटे में तेज आंधी-तूफान के साथ बारिश हो सकती है। कृपया खेतों में जल निकासी की व्यवस्था करें।";
                    audioReply = "Agli do ghantay mein bhaari baarish kee aashanka hai. Kripya nikaasi durust karein.";
                } else if (lang === "mr") {
                    reply = "मुसळधार पावसाचा इशारा! नागपूर परिसरात पुढील २ तासात वादळी पाऊस पडण्याची शक्यता आहे. पिकांमधून पाण्याचा निचरा वाढवा.";
                    audioReply = "पुढील दोन तासात मुसळधार पाऊस पडण्याची शक्यता आहे.";
                } else {
                    reply = "WARNING: Extreme rainfall alert in effect for Nagpur! Over 45mm/hr precipitation expected within 2 hours. Ensure drainage is cleared.";
                    audioReply = reply;
                }
            } else {
                if (lang === "hi") {
                    reply = `नागपुर में तापमान ${state.soilTemp}°C है। अगले 24 घंटों में हल्की बारिश की संभावना है।`;
                    audioReply = `Nagpur mein taapmaan ${state.soilTemp} degree Celsius hai. Halki baarish kee aashanka hai.`;
                } else if (lang === "mr") {
                    reply = `नागपूरमध्ये तापमान ${state.soilTemp}°C आहे. पुढील २४ तासांत हलक्या पावसाचा अंदाज आहे.`;
                    audioReply = `नागपूरमध्ये तापमान ${state.soilTemp} अंश सेल्सिअस आहे. हलक्या पावसाचा अंदाज आहे.`;
                } else {
                    reply = `Nagpur temperature is ${state.soilTemp}°C with partial cloud cover. Light showers are expected.`;
                    audioReply = reply;
                }
            }
        }
        else {
            if (lang === "hi") {
                reply = "धन्यवाद। कृपया फसल के रोग, मिट्टी की नमी या मौसम के बारे में प्रश्न पूछें।";
                audioReply = "Kripya crop disease, mitti ki nami ya mausam ke baare mein poochhein.";
            } else if (lang === "mr") {
                reply = "धन्यवाद. कृपया पिकांचे रोग, मातीचा ओलावा किंवा हवामानाबद्दल विचारा.";
                audioReply = "कृपया पिकांचे रोग किंवा हवामानाबद्दल विचारा.";
            } else {
                reply = "I can assist you with disease scans, moisture checks, and weather alerts. Try asking 'Is rain expected today?'";
                audioReply = reply;
            }
        }

        setTimeout(() => {
            addDialogueBubble(reply, "ai");
            speakText(audioReply, lang);
        }, 500);
    }

    // ------------------------------------------
    // SATELLITE GIS CANVAS RENDERER
    // ------------------------------------------
    const gisCanvas = document.getElementById("gis-map-canvas");
    
    function drawSatelliteGISMap() {
        if (!gisCanvas || state.activePage !== "page-gis") return;
        const ctx = gisCanvas.getContext("2d");
        const w = gisCanvas.width = gisCanvas.offsetWidth;
        const h = gisCanvas.height = gisCanvas.offsetHeight || 300;

        ctx.clearRect(0, 0, w, h);

        // Coordinate grids
        ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
        ctx.lineWidth = 1;
        const gridSize = 35;
        for (let x = 0; x < w; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y < h; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Draw crop fields
        const seed = state.gisTimelineIndex;
        ctx.globalAlpha = 0.55;
        
        // Field 1: Northeast (Healthy)
        let f1_val = 0.65 + (seed * 0.025);
        if (state.activeAlert === "drought") f1_val -= 0.3;
        ctx.fillStyle = getMapColor(f1_val, state.gisLayer);
        ctx.fillRect(50, 40, w / 2.5, h / 2.8);
        
        // Field 2: Northwest
        let f2_val = 0.8 + (seed * 0.015);
        if (state.activeAlert === "drought") f2_val -= 0.25;
        ctx.fillStyle = getMapColor(f2_val, state.gisLayer);
        ctx.fillRect(w / 2 + 10, 30, w / 2.8, h / 2.5);

        // Field 3: South-West (Affected zone)
        let f3_val = 0.5 - (seed * 0.02);
        if (state.activeAlert === "storm") f3_val = 0.35;
        if (state.activeAlert === "drought") f3_val = 0.15;
        ctx.fillStyle = getMapColor(f3_val, state.gisLayer);
        ctx.fillRect(30, h / 2 + 10, w / 2.8, h / 2.6);

        // Field 4: South-East (Plowed field)
        let f4_val = 0.3;
        ctx.fillStyle = getMapColor(f4_val, state.gisLayer);
        ctx.fillRect(w / 2 - 20, h / 2 + 30, w / 2.2, h / 3);

        ctx.globalAlpha = 1.0;

        // Boundaries
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 1;
        ctx.strokeRect(50, 40, w / 2.5, h / 2.8);
        ctx.strokeRect(w / 2 + 10, 30, w / 2.8, h / 2.5);
        ctx.strokeRect(30, h / 2 + 10, w / 2.8, h / 2.6);
        ctx.strokeRect(w / 2 - 20, h / 2 + 30, w / 2.2, h / 3);

        // Labels
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.font = "10px Inter";
        const labelNW = state.language === "hi" ? "ग्रिड उत्तर-पश्चिम (सोयाबीन)" : (state.language === "mr" ? "ग्रिड उत्तर-पश्चिम (सोयाबीन)" : "Grid NW (Soybean)");
        const labelNE = state.language === "hi" ? "ग्रिड उत्तर-पूर्व (कपास)" : (state.language === "mr" ? "ग्रिड उत्तर-पूर्व (कापूस)" : "Grid NE (Cotton)");
        const labelSW = state.language === "hi" ? "ग्रिड दक्षिण-पश्चिम (प्रभावित)" : (state.language === "mr" ? "ग्रिड दक्षिण-पश्चिम (बाधित)" : "Grid SW (Affected)");
        
        ctx.fillText(labelNW, 60, 60);
        ctx.fillText(labelNE, w / 2 + 20, 50);
        ctx.fillText(labelSW, 40, h / 2 + 35);

        // Nagpur coordinate crosshair
        ctx.strokeStyle = "var(--orange-primary)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const cx = w / 2 - 30;
        const cy = h / 2 - 10;
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.moveTo(cx - 14, cy); ctx.lineTo(cx + 14, cy);
        ctx.moveTo(cx, cy - 14); ctx.lineTo(cx, cy + 14);
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.font = "bold 9px Outfit";
        ctx.fillText(state.language === "hi" ? "नागपुर स्टेशन 1" : (state.language === "mr" ? "नागपूर स्टेशन १" : "Nagpur Stn #1"), cx + 12, cy - 5);
        
        // Calculate average index
        const avgIndex = (f1_val + f2_val + f3_val + f4_val) / 4;
        const ndviValEl = document.getElementById("avg-ndvi-val");
        if (ndviValEl) {
            const statusStr = avgIndex > 0.6 ? (state.language === "hi" ? "उत्तम" : (state.language === "mr" ? "उत्कृष्ट" : "Optimal")) : 
                             (avgIndex > 0.4 ? (state.language === "hi" ? "सामान्य" : (state.language === "mr" ? "मध्यम" : "Moderate")) : 
                             (state.language === "hi" ? "तनावपूर्ण" : (state.language === "mr" ? "तणाव" : "Stress")));
            ndviValEl.textContent = `${avgIndex.toFixed(2)} (${statusStr})`;
            ndviValEl.className = "val " + (avgIndex > 0.6 ? "text-good" : (avgIndex > 0.4 ? "risk-med" : "risk-high"));
            
            // Sync overview stats
            document.getElementById("stat-ndvi-mean").textContent = avgIndex.toFixed(2);
        }
    }

    function getMapColor(val, layer) {
        val = Math.max(0, Math.min(1, val));
        if (layer === "ndvi") {
            if (val < 0.5) {
                let ratio = val / 0.5;
                let r = Math.round(214 + (255 - 214) * ratio);
                let g = Math.round(48 + (234 - 48) * ratio);
                let b = Math.round(49 + (167 - 49) * ratio);
                return `rgb(${r},${g},${b})`;
            } else {
                let ratio = (val - 0.5) / 0.5;
                let r = Math.round(255 - (255 - 46) * ratio);
                let g = Math.round(234 - (234 - 204) * ratio);
                let b = Math.round(167 - (167 - 113) * ratio);
                return `rgb(${r},${g},${b})`;
            }
        } else if (layer === "moisture") {
            if (val < 0.5) {
                let ratio = val / 0.5;
                let r = Math.round(255 - (255 - 116) * ratio);
                let g = Math.round(234 - (234 - 185) * ratio);
                let b = Math.round(167 - (167 - 255) * ratio);
                return `rgb(${r},${g},${b})`;
            } else {
                let ratio = (val - 0.5) / 0.5;
                let r = Math.round(116 - (116 - 9) * ratio);
                let g = Math.round(185 - (185 - 132) * ratio);
                let b = Math.round(255 - (255 - 227) * ratio);
                return `rgb(${r},${g},${b})`;
            }
        } else {
            if (val < 0.5) {
                let ratio = val / 0.5;
                let r = Math.round(9 + (255 - 9) * ratio);
                let g = Math.round(132 + (234 - 132) * ratio);
                let b = Math.round(227 - (227 - 167) * ratio);
                return `rgb(${r},${g},${b})`;
            } else {
                let ratio = (val - 0.5) / 0.5;
                let r = Math.round(255 - (255 - 214) * ratio);
                let g = Math.round(234 - (234 - 48) * ratio);
                let b = Math.round(167 - (167 - 49) * ratio);
                return `rgb(${r},${g},${b})`;
            }
        }
    }

    // Date History slider
    const dateSlider = document.getElementById("map-date-slider");
    const dateLabel = document.getElementById("timeline-date-label");
    dateSlider.addEventListener("input", (e) => {
        const idx = parseInt(e.target.value);
        state.gisTimelineIndex = idx;
        dateLabel.textContent = timelineDates[state.language][idx];
        drawSatelliteGISMap();
    });

    // Layer selectors
    document.getElementById("layer-ndvi").addEventListener("click", () => toggleLayerBtn("ndvi"));
    document.getElementById("layer-moisture").addEventListener("click", () => toggleLayerBtn("moisture"));
    document.getElementById("layer-thermal").addEventListener("click", () => toggleLayerBtn("thermal"));

    function toggleLayerBtn(layer) {
        state.gisLayer = layer;
        document.querySelectorAll(".layer-chip").forEach(btn => btn.classList.remove("active"));
        if (layer === "ndvi") document.getElementById("layer-ndvi").classList.add("active");
        if (layer === "moisture") document.getElementById("layer-moisture").classList.add("active");
        if (layer === "thermal") document.getElementById("layer-thermal").classList.add("active");
        
        const legendGradient = document.querySelector(".gradient-bar-legend");
        legendGradient.className = `gradient-bar-legend ${layer}`;
        drawSatelliteGISMap();
    }

    // ------------------------------------------
    // CHARTS ENGINE (Chart.js)
    // ------------------------------------------
    let moistureTempChart = null;
    let npkChart = null;

    function initCharts() {
        const ctxMT = document.getElementById("chart-moisture-temp").getContext("2d");
        const ctxNPK = document.getElementById("chart-npk").getContext("2d");

        moistureTempChart = new Chart(ctxMT, {
            type: 'line',
            data: {
                labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', 'Pred 20:00'],
                datasets: [
                    {
                        label: 'Soil Moisture (%)',
                        data: [71, 70, 68, 67, 69, 72, 71],
                        borderColor: '#00aeef',
                        backgroundColor: 'rgba(0, 174, 239, 0.08)',
                        borderWidth: 2.5,
                        tension: 0.3,
                        fill: true,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Temperature (°C)',
                        data: [26, 29, 32, 34, 33, 31, 29],
                        borderColor: '#f15a24',
                        backgroundColor: 'rgba(241, 90, 36, 0.08)',
                        borderWidth: 2,
                        tension: 0.3,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#f5f6fa', font: { family: 'Inter', size: 11 } } }
                },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a4b0be' } },
                    y: {
                        type: 'linear', position: 'left',
                        grid: { color: 'rgba(255, 255, 255, 0.04)' },
                        ticks: { color: '#00aeef' }, min: 0, max: 100
                    },
                    y1: {
                        type: 'linear', position: 'right',
                        ticks: { color: '#f15a24' },
                        grid: { drawOnChartArea: false }, min: 15, max: 45
                    }
                }
            }
        });

        npkChart = new Chart(ctxNPK, {
            type: 'bar',
            data: {
                labels: ['Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)'],
                datasets: [{
                    label: 'Measured Soil Value (PPM)',
                    data: [state.npk.N, state.npk.P, state.npk.K],
                    backgroundColor: ['rgba(108, 92, 231, 0.65)', 'rgba(0, 174, 239, 0.65)', 'rgba(241, 90, 36, 0.65)'],
                    borderColor: ['#6c5ce7', '#00aeef', '#f15a24'],
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a4b0be' } },
                    y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#a4b0be' }, min: 0, max: 250 }
                }
            }
        });
    }

    initCharts();

    function updateChartsLanguage() {
        if (!moistureTempChart || !npkChart) return;
        
        const isHi = state.language === "hi";
        const isMr = state.language === "mr";
        
        let labelMoisture = "Soil Moisture (%)";
        let labelTemp = "Temperature (°C)";
        let labelNPK = "Measured Value (PPM)";
        
        if (isHi) {
            labelMoisture = "मिट्टी की नमी (%)";
            labelTemp = "तापमान (°C)";
            labelNPK = "मापा गया मूल्य (PPM)";
        } else if (isMr) {
            labelMoisture = "मातीचा ओलावा (%)";
            labelTemp = "तापमान (°C)";
            labelNPK = "मोजलेले प्रमाण (PPM)";
        }
        
        moistureTempChart.data.datasets[0].label = labelMoisture;
        moistureTempChart.data.datasets[1].label = labelTemp;
        moistureTempChart.update();
        
        npkChart.data.datasets[0].label = labelNPK;
        npkChart.update();
    }

    // ------------------------------------------
    // SYSTEM ALERT CONTROLLER
    // ------------------------------------------
    const stormBtn = document.getElementById("btn-trigger-storm");
    const droughtBtn = document.getElementById("btn-trigger-drought");
    const pestsBtn = document.getElementById("btn-trigger-pests");
    const clearAlertsBtn = document.getElementById("btn-clear-alerts");

    // Home components inside phone
    const homeRiskCard = document.getElementById("home-risk-card");
    const homeRiskText = document.getElementById("home-risk-text");
    const homeRiskSubtext = document.getElementById("home-risk-subtext");
    const homeAlertBanner = document.getElementById("home-alert-banner");
    const homeAlertText = document.getElementById("home-alert-banner-text");

    // Inside Alert Screen
    const alertTitle = document.getElementById("alert-title");
    const alertMessage = document.getElementById("alert-message");
    const alertSteps = document.getElementById("alert-steps");

    function triggerAlert(alertType) {
        state.activeAlert = alertType;
        document.querySelectorAll(".trigger-alert-btn").forEach(btn => btn.classList.remove("active"));
        
        homeRiskCard.classList.add("high-risk-border");
        homeRiskText.textContent = translations[state.language].risk_high;
        homeRiskText.className = "metric-value risk-high";
        homeAlertBanner.classList.remove("hidden");
        
        document.getElementById("stat-alerts-count").textContent = "1";

        if (alertType === "storm") {
            stormBtn.classList.add("active");
            state.soilMoisture = 94;
            state.soilTemp = 24;
            
            homeRiskSubtext.textContent = state.language === "hi" ? "बाढ़ का जोखिम" : (state.language === "mr" ? "पुराचा धोका" : "Flooding hazard risk");
            homeAlertText.textContent = translations[state.language].storm_alert_banner;

            alertTitle.textContent = translations[state.language].storm_alert_title_text;
            alertMessage.textContent = translations[state.language].storm_alert_desc_text;
            
            alertSteps.innerHTML = state.language === "hi" ? `
                <li>पानी के बहाव को बढ़ाने के लिए खेतों की जल निकासी नालियों को खोलें।</li>
                <li>सभी ड्रिप या स्प्रिंकलर सिंचाई प्रणालियों को तुरंत रोकें।</li>
                <li>कीटनाशकों के छिड़काव से बचें; यह तुरंत बह जाएगा।</li>
            ` : (state.language === "mr" ? `
                <li>शेतात पाण्याचा साचू नये म्हणून पाण्याचा निचरा करणारी चॅनेल्स खुली करा.</li>
                <li>ठिबक किंवा तुषार सिंचन पद्धती तात्काळ थांबवा.</li>
                <li>खते किंवा औषध फवारणी टाळा; वाहून जाण्याची दाट शक्यता आहे.</li>
            ` : `
                <li>Open auxiliary field drains to maximize run-off drainage.</li>
                <li>Halt all drip/sprinkler irrigation systems immediately.</li>
                <li>Avoid applying pesticide sprays; run-off will occur immediately.</li>
            `);

            moistureTempChart.data.datasets[0].data = [71, 70, 75, 82, 89, 94, 95];
            moistureTempChart.data.datasets[1].data = [26, 28, 27, 25, 24, 24, 23];
            moistureTempChart.update();
            toggleLayerBtn("moisture");
        } 
        else if (alertType === "drought") {
            droughtBtn.classList.add("active");
            state.soilMoisture = 38;
            state.soilTemp = 38;

            homeRiskSubtext.textContent = state.language === "hi" ? "सूखी मिट्टी का तनाव" : (state.language === "mr" ? "कोरड्या मातीचा ताण" : "Arid soil stress warning");
            homeAlertText.textContent = state.language === "hi" ? "गंभीर जल तनाव। देखने के लिए टैप करें।" : (state.language === "mr" ? "पाण्याचा तीव्र ताण. पाहण्यासाठी टॅप करा." : "Critical water stress. Tap to view.");

            alertTitle.textContent = state.language === "hi" ? "सूखा और अत्यधिक गर्मी की चेतावनी" : (state.language === "mr" ? "दुष्काळ आणि उष्णतेचा इशारा" : "Drought & Heat Stress Alert");
            alertMessage.textContent = state.language === "hi" ? 
                "भुवन उपग्रह सूचकांक पिछले 18 दिनों से थर्मल विसंगतियों और शून्य वर्षा का संकेत देते हैं। मिट्टी की नमी 38% तक गिर गई है।" : 
                (state.language === "mr" ? "भुवन सॅटेलाइट निर्देशांकावरून गेल्या १८ दिवसात उष्णता आणि शून्य पावसाची नोंद झाली आहे. ओलावा ३८% खाली आला आहे." : 
                "Bhuvan satellite indices indicate thermal anomalies and zero precipitation for 18 days. Ground sensor nodes reports critical moisture depletion (38%).");
            
            alertSteps.innerHTML = state.language === "hi" ? `
                <li>प्रभावित ग्रिड में ड्रिप सिंचाई प्रणाली को तुरंत चालू करें।</li>
                <li>वाष्पीकरण को रोकने के लिए फसलों के चारों ओर पुआल का मल्च लगाएं।</li>
                <li>सुबह जल्दी या शाम को सिंचाई करने को प्राथमिकता दें।</li>
            ` : (state.language === "mr" ? `
                <li>बाधित भागात तातडीने ठिबक सिंचन सुरू करा.</li>
                <li>मातीतील पाण्याचे बाष्पीभवन रोखण्यासाठी पिकांभोवती पालापाचोळ्याचे पांघरूण घाला.</li>
                <li>बाष्पीभवन कमी होण्यासाठी सकाळी लवकर किंवा संध्याकाळी पाणी देणे निवडा.</li>
            ` : `
                <li>Initiate emergency drip irrigation scheduling in affected Grid.</li>
                <li>Apply straw mulch around crops to suppress soil water evaporation.</li>
                <li>Prioritize irrigation during low solar evaporation periods.</li>
            `);

            moistureTempChart.data.datasets[0].data = [65, 58, 50, 44, 40, 38, 36];
            moistureTempChart.data.datasets[1].data = [28, 32, 35, 38, 38, 37, 36];
            moistureTempChart.update();
            toggleLayerBtn("thermal");
        } 
        else if (alertType === "pests") {
            pestsBtn.classList.add("active");
            homeRiskSubtext.textContent = state.language === "hi" ? "टिड्डियों का प्रकोप" : (state.language === "mr" ? "टोळधाडीचा प्रादुर्भाव" : "Locust activity warning");
            homeAlertText.textContent = state.language === "hi" ? "कीट हमले का खतरा। देखने के लिए टैप करें।" : (state.language === "mr" ? "कीटक हल्ल्याचा धोका. पाहण्यासाठी टॅप करा." : "Pest attack risk high. Tap to view.");

            alertTitle.textContent = state.language === "hi" ? "टिड्डी दल के प्रकोप की चेतावनी" : (state.language === "mr" ? "टोळधाडीचा प्रादुर्भाव इशारा" : "Pest / Locust Outbreak Alert");
            alertMessage.textContent = state.language === "hi" ? 
                "एआई-संचालित कंप्यूटर विज़न प्रणाली ने पड़ोसी जिले में टिड्डियों के बड़े झुंड का पता लगाया है। अगले 6 घंटों में नागपुर क्षेत्र की ओर बढ़ने की आशंका।" : 
                (state.language === "mr" ? "एआय कॉम्प्युटर व्हिजनद्वारे शेजारील जिल्ह्यात टोळधाडीचा मोठा प्रादुर्भाव आढळला आहे. पुढील ६ तासात नागपूरकडे येण्याची शक्यता." : 
                "AI-Powered computer vision reports crop damage by desert locusts in neighboring district. Swarm movement indicates heading here within 6 hours.");
            
            alertSteps.innerHTML = state.language === "hi" ? `
                <li>सीमावर्ती पंक्तियों में नीम के तेल या रसायनों की छिड़काव बाड़ तैयार करें।</li>
                <li>हवा की दिशा के अनुसार सीमाओं पर धुआं करें।</li>
                <li>स्कैन कैमरा का उपयोग करके फसल की पत्तियों की निरंतर निगरानी करें।</li>
            ` : (state.language === "mr" ? `
                <li>सीमेवरील पिकांवर कडुनिंब तेल किंवा रासायनिक फवारणीची संरक्षक भिंत तयार करा.</li>
                <li>सकाळी वाऱ्याच्या दिशेनुसार धुराचे अडथळे निर्माण करा.</li>
                <li>मोबाईल स्कॅन कॅमेऱ्याद्वारे पिकाचे बारीक निरीक्षण करत रहा.</li>
            ` : `
                <li>Prepare chemical spray barriers (Neem oil or pesticides) in boundary rows.</li>
                <li>Create physical smoke barriers at borders during wind changes.</li>
                <li>Monitor crop leaves continuously using the scan camera utility.</li>
            `);

            toggleLayerBtn("ndvi");
        }

        // Sync overview stats
        document.getElementById("stat-soil-moisture-val").textContent = `${state.soilMoisture}%`;
        drawSatelliteGISMap();
    }

    function clearAlerts() {
        state.activeAlert = null;
        document.querySelectorAll(".trigger-alert-btn").forEach(btn => btn.classList.remove("active"));
        
        homeRiskCard.classList.remove("high-risk-border");
        homeRiskText.textContent = translations[state.language].risk_med;
        homeRiskText.className = "metric-value risk-med";
        homeRiskSubtext.textContent = translations[state.language].risk_stable_sub;
        homeAlertBanner.classList.add("hidden");
        
        document.getElementById("stat-alerts-count").textContent = "0";

        state.soilMoisture = 72;
        state.soilTemp = 32;
        document.getElementById("stat-soil-moisture-val").textContent = `72%`;

        moistureTempChart.data.datasets[0].data = [71, 70, 68, 67, 69, 72, 71];
        moistureTempChart.data.datasets[1].data = [26, 29, 32, 34, 33, 31, 29];
        moistureTempChart.update();

        toggleLayerBtn("ndvi");
    }

    stormBtn.addEventListener("click", () => triggerAlert("storm"));
    droughtBtn.addEventListener("click", () => triggerAlert("drought"));
    pestsBtn.addEventListener("click", () => triggerAlert("pests"));
    clearAlertsBtn.addEventListener("click", clearAlerts);

    homeAlertBanner.addEventListener("click", () => showScreen("alert"));
    document.getElementById("btn-alert-acknowledge").addEventListener("click", () => {
        clearAlerts();
        showScreen("home");
    });

    // Control parameters tuning
    const slideSens = document.getElementById("slide-sensitivity");
    const valSens = document.getElementById("val-sensitivity");
    slideSens.addEventListener("input", (e) => {
        valSens.textContent = e.target.value;
        state.sensitivity = parseFloat(e.target.value);
    });

    const slideCut = document.getElementById("slide-cutoff");
    const valCut = document.getElementById("val-cutoff");
    slideCut.addEventListener("input", (e) => {
        valCut.textContent = e.target.value + "%";
        state.cutoff = parseInt(e.target.value);
    });

    const slideTemp = document.getElementById("slide-temperature");
    const valTemp = document.getElementById("val-temperature");
    slideTemp.addEventListener("input", (e) => {
        valTemp.textContent = e.target.value;
        state.temperature = parseFloat(e.target.value);
    });

    // ------------------------------------------
    // SCHEMES DIRECTORY (Search & Filter)
    // ------------------------------------------
    const schemesContainer = document.getElementById("schemes-container");
    const schemeSearchInput = document.getElementById("scheme-search-input");
    const filterChips = document.querySelectorAll(".filter-chip");
    let activeFilter = "all";

    function renderSchemes() {
        if (!schemesContainer) return;
        schemesContainer.innerHTML = "";

        const query = schemeSearchInput.value.toLowerCase();
        const currentSchemes = schemesData[state.language] || schemesData["en"];

        const filtered = currentSchemes.filter(s => {
            const matchesCategory = activeFilter === "all" || s.category === activeFilter;
            const matchesSearch = s.title.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            schemesContainer.innerHTML = `<div class='no-schemes-message'>${
                state.language === "hi" ? "कोई मिलान योजना नहीं मिली।" : 
                (state.language === "mr" ? "कोणतीही योजना आढळली नाही." : "No matching government schemes found.")
            }</div>`;
            return;
        }

        filtered.forEach(scheme => {
            const card = document.createElement("div");
            card.className = "scheme-card";
            
            const badgeLabel = scheme.category === "insurance" ? (state.language === "hi" ? "बीमा" : (state.language === "mr" ? "विमा" : "Insurance")) :
                              (scheme.category === "subsidy" ? (state.language === "hi" ? "अनुदान" : (state.language === "mr" ? "अनुदान" : "Subsidy")) :
                              (state.language === "hi" ? "सिंचाई" : (state.language === "mr" ? "सिंचन" : "Irrigation")));

            card.innerHTML = `
                <span class="scheme-badge ${scheme.category}">${badgeLabel}</span>
                <h4>${scheme.title}</h4>
                <p class="scheme-desc">${scheme.desc}</p>
                <div class="scheme-benefits">
                    <strong>${state.language === "hi" ? "मुख्य लाभ" : (state.language === "mr" ? "मुख्य लाभ" : "Key Benefit")}:</strong> ${scheme.benefits}
                </div>
            `;
            schemesContainer.appendChild(card);
        });
    }

    schemeSearchInput.addEventListener("input", renderSchemes);
    filterChips.forEach(chip => {
        chip.addEventListener("click", () => {
            filterChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            activeFilter = chip.getAttribute("data-filter");
            renderSchemes();
        });
    });

    // Initialize English Language
    translateApp("en");
});
