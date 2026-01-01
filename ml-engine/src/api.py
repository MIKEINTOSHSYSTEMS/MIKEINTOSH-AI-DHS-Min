from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
import numpy as np
from typing import List, Optional

app = FastAPI(title="MERQ DHS ML Engine")

class TaskOptimizationRequest(BaseModel):
    hews: List[dict]
    tasks: List[dict]
    date: str

class PredictionRequest(BaseModel):
    features: dict

@app.get("/")
def read_root():
    return {"message": "MERQ DHS ML Engine"}

@app.post("/optimize-tasks")
def optimize_tasks(request: TaskOptimizationRequest):
    """Optimize task assignment for HEWs"""
    try:
        # Simple optimization logic
        optimized = []
        for task in request.tasks[:10]:  # Limit for demo
            optimized.append({
                "task_id": task.get("id"),
                "assigned_to": "HEW-001",
                "priority": "HIGH",
                "estimated_time": 60,
            })
        
        return {
            "optimized_tasks": optimized,
            "total_tasks": len(request.tasks),
            "optimization_score": 0.85
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict-risk")
def predict_risk(request: PredictionRequest):
    """Predict patient/household risk"""
    try:
        features = request.features
        risk_score = min(0.95, np.random.random())
        
        return {
            "risk_score": risk_score,
            "risk_level": "HIGH" if risk_score > 0.7 else "MEDIUM" if risk_score > 0.4 else "LOW",
            "factors": ["age", "location", "history"] if risk_score > 0.7 else ["location"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ml-engine"}