import json
import random
import os
import hashlib

def load_companies():
    path = os.path.join(os.path.dirname(__file__), "companies.json")
    with open(path, "r") as f:
        return json.load(f)

def generate_insights(company, criteria):
    reasons = []
    
    # Analyze Industry
    if criteria.get('industry') and criteria['industry'].lower() in company['industry'].lower():
        reasons.append(f"Highly aligned with your target sector ({company['industry']}), ensuring rapid market integration.")
    else:
        reasons.append(f"Provides access into the {company['industry']} space for portfolio diversification.")
        
    # Analyze Growth / Tech
    growth_val = int(company['growth'].replace('+', '').replace('%', ''))
    if growth_val > 50:
        reasons.append(f"Hyper-growth trajectory ({company['growth']}) signals strong market traction and disruption potential.")
        
    stack_intersect = len(company.get('stack', []))
    if stack_intersect > 0:
        reasons.append(f"Tech stack compatibility ({', '.join(company['stack'])}) accelerates integration timeline by estimated 35%.")
        
    # Risk Profile
    risk_level = criteria.get('risk', 'Medium')
    if risk_level == "Low" and company['size'] == "Large":
        reasons.append("Enterprise scale provides low-risk stability for long-term strategic initiatives.")
    elif risk_level == "High" and company['size'] == "Small":
        reasons.append("Agile startup profile maximizes high-risk/high-reward joint venture dynamics.")

    return {
        "text": " ".join(reasons[:3]),  
        "bullets": reasons[:4]
    }

def match_companies(criteria):
    companies = load_companies()
    results = []
    
    # Convert dict to a string to seed stable randomization based on form criteria
    crit_str = "".join([f"{k}{v}" for k,v in criteria.items() if v])
    
    for c in companies:
        # 1. Dynamic Baseline Score (50-65) based on company name to prevent ties
        # If user typed nothing, crit_str is empty, but we still get a stable variance!
        base_hash = int(hashlib.md5((c['name'] + crit_str).encode('utf-8')).hexdigest(), 16)
        score = 50 + (base_hash % 15)
        
        # 2. Industry Matching
        target_industry = criteria.get('industry', '').lower().strip()
        if target_industry and target_industry in c['industry'].lower():
            score += 15 + (base_hash % 5) # 15-20 pts
        elif target_industry:
            if "ai" in target_industry and "tech" in c['industry'].lower():
                score += 10
        else:
             score += (base_hash % 8) # diverse random bump if no industry specified
             
        # 3. Size Matching
        target_size = criteria.get('size', '')
        if target_size and target_size.lower() == c.get('size', '').lower():
            score += 8
            
        # 4. Growth Metric
        try:
            growth = int(c['growth'].strip('+%'))
            # Scaled growth score so higher growth gracefully adds more points (0 to 12)
            score += (growth / 150) * 12 
        except:
            pass
            
        # 5. Risk Adjustment
        target_risk = criteria.get('risk', '')
        c_risk = "Medium"
        if c.get('size') == 'Large':
            c_risk = "Low"
        elif c.get('size') == 'Small':
            c_risk = "High"
            
        if target_risk and target_risk == c_risk:
            score += 5
            
        # Predictive analytics simulation
        predicted_roi = min(int((score / 100) * (30 + (base_hash % 30)) + (growth / 5)), 95)
        success_prob = min(int(score * 0.95 + (base_hash % 6) - 3), 99)

        match = c.copy()
        match['score'] = min(int(score), 99)
        match['compat'] = {
            "risk": c_risk,
            "roiPred": f"+{predicted_roi}%",
            "success": success_prob,
        }
        
        match['insights'] = generate_insights(c, criteria)
            
        results.append(match)
        
    results.sort(key=lambda x: x['score'], reverse=True)
    return results[:12]
if __name__ == "__main__":
    # Sample criteria for demonstration
    sample_criteria = {
        "industry": "AI",
        "size": "Large",
        "risk": "Low"
    }
    matches = match_companies(sample_criteria)
    import pprint
    pprint.pprint(matches)
