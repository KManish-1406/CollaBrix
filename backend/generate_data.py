import json
import random

bases = [
    {"name":"NexaTech",       "logo":"🔵", "industry":"SaaS / AI"},
    {"name":"GreenBridge",    "logo":"🟢", "industry":"CleanTech"},
    {"name":"PulseAnalytics", "logo":"🟣", "industry":"Data Analytics"},
    {"name":"OmniRetail",     "logo":"🟠", "industry":"E-Commerce"},
    {"name":"HealthCore AI",  "logo":"🔴", "industry":"HealthTech"},
    {"name":"FinWave",        "logo":"🟡", "industry":"FinTech"},
    {"name":"CloudMesh",      "logo":"⚪", "industry":"Cloud Infra"},
    {"name":"EduSpark",       "logo":"🟤", "industry":"EdTech"},
    {"name":"LogiPath",       "logo":"🔷", "industry":"Logistics Tech"},
    {"name":"SecureLayer",    "logo":"🔶", "industry":"Cybersecurity"},
    {"name":"BioVantage",     "logo":"💚", "industry":"BioTech"},
    {"name":"MediaForge",     "logo":"💜", "industry":"MediaTech"},
    {"name":"TerraFlow",      "logo":"🌿", "industry":"AgriTech"},
    {"name":"AutoMind",       "logo":"🚗", "industry":"AutoTech / AI"},
    {"name":"Quantifi",       "logo":"📊", "industry":"FinTech"},
    {"name":"TravelMesh",     "logo":"✈️", "industry":"TravelTech"},
    {"name":"PropVision",     "logo":"🏠", "industry":"PropTech"},
    {"name":"AIWorkforce",    "logo":"🤖", "industry":"HR Tech / AI"},
    {"name":"DataSentinel",   "logo":"🔒", "industry":"Data Privacy"},
    {"name":"NanoFab",        "logo":"⚗️", "industry":"DeepTech"},
]

adjectives = ["Global", "Prime", "Apex", "Nova", "Zenith", "Core", "Stream", "Horizon", "Vanguard", "Quantum"]
suffixes = ["Systems", "Dynamics", "Solutions", "Technologies", "Networks", "Labs", "Partners", "Group"]
industries = ["SaaS / AI", "CleanTech", "Data Analytics", "E-Commerce", "HealthTech", "FinTech", "Cloud Infra", "EdTech", "Logistics Tech", "Cybersecurity", "BioTech", "MediaTech", "AgriTech", "AutoTech / AI", "TravelTech", "PropTech", "HR Tech / AI", "Data Privacy", "DeepTech", "Manufacturing Tech", "RetailTech"]
locations = ["San Francisco, CA", "Austin, TX", "New York, NY", "Chicago, IL", "Boston, MA", "Miami, FL", "Seattle, WA", "Denver, CO", "Dallas, TX", "Washington, DC", "San Diego, CA", "Los Angeles, CA", "Detroit, MI", "Nashville, TN", "Phoenix, AZ"]
stacks = [["React","Python","AWS"], ["Vue","Go","GCP"], ["Angular","Java","Azure"], ["Next.js","Node","AWS"], ["React","Scala","GCP"], ["Vue","PHP","DigitalOcean"], ["React","Java","AWS"], ["Angular","Rust","Azure"], ["Python","R","AWS"], ["React","Node","Vercel"], ["Vue","Python","AWS"], ["React","C++","Azure"], ["Next.js","Node","GCP"], ["React","Go","AWS"], ["Python","Julia","AWS"]]

portfolios = [
    {"name": "AI Predictive System", "desc": "Implemented a modular ML model generating $2M ARR.", "status": "Completed 2023"},
    {"name": "Global Marketplace V2", "desc": "Scalable web platform handling 500k daily txns.", "status": "Live 2024"},
    {"name": "Automated Cloud Sync", "desc": "Enterprise cloud synchronization infrastructure.", "status": "In Development"},
    {"name": "Decentralized KYC", "desc": "Blockchain identity verification service.", "status": "Beta"},
    {"name": "Vision AI Camera API", "desc": "Deep learning camera API for defect detection.", "status": "Completed 2022"},
    {"name": "B2B Payment Gateway", "desc": "Instant crypto/fiat B2B settlement layer.", "status": "Live 2023"},
    {"name": "ESG Tracking Dashboard", "desc": "Sustainability tracking for corporate compliance.", "status": "Live 2024"}
]

companies = []
for i in range(50):
    if i < len(bases):
        c = bases[i].copy()
    else:
        c = {"name": f"{random.choice(adjectives)}{random.choice(suffixes)}", "logo": random.choice(["🔵","🟢","🟣","🟠","🔴","🟡","⚪","🟤","🔷","🔶","💚","💜","🌿","🚗","📊","✈️","🏠","🤖","🔒","⚗️"]), "industry": random.choice(industries)}
    
    c["id"] = i + 1
    rev_millions = random.randint(10, 250)
    c["revenue"] = f"${rev_millions}M"
    c["location"] = random.choice(locations)
    c["stack"] = random.choice(stacks)
    if rev_millions < 30:
        c["size"] = "Small"
        emp = random.randint(20, 100)
    elif rev_millions < 100:
        c["size"] = "Mid"
        emp = random.randint(100, 300)
    else:
        c["size"] = "Large"
        emp = random.randint(300, 1000)
    
    c["founded"] = random.randint(2012, 2022)
    c["employees"] = emp
    c["growth"] = f"+{random.randint(10, 150)}%"
    
    # [NEW] Add Context Details
    clean_name = c["name"].lower().replace(' ', '').replace('/', '')
    c["contact"] = {
        "email": f"partnerships@{clean_name}.com",
        "phone": f"+1 ({random.randint(200,999)}) {random.randint(100,999)}-{random.randint(1000,9999)}",
        "website": f"www.{clean_name}.com"
    }
    
    # [NEW] Add Projects
    num_projects = random.randint(1, 3)
    c["projects"] = random.sample(portfolios, num_projects)

    companies.append(c)

with open("companies.json", "w") as f:
    json.dump(companies, f, indent=4)

print("Generated companies.json with Contact and Portfolio data.")
