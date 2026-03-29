from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os
import matcher

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def load_json(filename):
    path = os.path.join(os.path.dirname(__file__), filename)
    with open(path, "r") as f:
        return json.load(f)

# Load synthetic companies
COMPANIES = load_json("companies.json")

# Simulated Partnership History
PARTNERSHIP_HISTORY = [
    {"id":1,  "companies":"NexaTech + PulseAnalytics", "year":2022, "duration":"18 mo", "outcome":"Success", "roi":"+42%", "notes":"Joint AI analytics product launched"},
    {"id":2,  "companies":"GreenBridge + TerraFlow",   "year":2023, "duration":"12 mo", "outcome":"Success", "roi":"+38%", "notes":"Agri-Climate sensor platform"},
    {"id":3,  "companies":"OmniRetail + LogiPath",      "year":2021, "duration":"24 mo", "outcome":"Success", "roi":"+27%", "notes":"Same-day logistics network"},
    {"id":4,  "companies":"HealthCore + BioVantage",    "year":2023, "duration":"9 mo",  "outcome":"Active",  "roi":"+31%", "notes":"Gene therapy monitoring app"},
    {"id":5,  "companies":"FinWave + Quantifi",         "year":2022, "duration":"15 mo", "outcome":"Success", "roi":"+35%", "notes":"Algo trading SaaS product"},
]

class MatchCriteria(BaseModel):
    industry: str = ""
    goal: str = ""
    budget: str = ""
    size: str = ""
    risk: str = ""

@app.get("/api/companies")
async def get_companies():
    return COMPANIES

@app.get("/api/compatibility")
async def get_compatibility():
    # Return default top 15 matches for the general insights page
    return matcher.match_companies({})[:15]

@app.get("/api/history")
async def get_history():
    return PARTNERSHIP_HISTORY

@app.post("/api/match")
async def generate_matches(criteria: MatchCriteria):
    crit_dict = criteria.model_dump()
    matches = matcher.match_companies(crit_dict)
    return matches

@app.get("/api/insights")
async def get_insights():
    return {
        "successData": {
            "labels": ["Technical Fit", "Market Synergy", "Financial Align", "Cultural Fit", "Growth Potential", "Risk Profile"]
        },
        "roiTimeData": {
            "labels": ["Mo 1", "Mo 3", "Mo 6", "Mo 9", "Mo 12", "Mo 18", "Mo 24"]
        }
    }
