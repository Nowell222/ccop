from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from app.dependencies import get_current_user
from app.models import User

router = APIRouter(prefix="/sage", tags=["sage"])


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: List[ChatMessage] = []


class ChatResponse(BaseModel):
    response: str


# Simple rule-based responses for S.A.G.E.
# In production, this would integrate with an actual AI model
SAGE_RESPONSES = {
    "commute": """Great question! Here are some effective ways to reduce your commute emissions:

1. **Public Transportation**: Buses and trains emit significantly less CO₂ per passenger than cars
2. **Carpooling**: Share rides with colleagues to reduce individual emissions by up to 75%
3. **Cycling or Walking**: Zero emissions for short distances, plus health benefits!
4. **Electric Vehicles**: If driving is necessary, EVs produce 50-70% less emissions
5. **Remote Work**: Even one day per week working from home can reduce annual emissions substantially

Would you like specific recommendations based on your commute distance?""",
    "long-distance": """For sustainable long-distance travel, consider these options:

1. **Train over Plane**: Trains emit up to 90% less CO₂ than flights for similar distances
2. **Direct Flights**: If flying is necessary, direct flights are more efficient than connections
3. **Carbon Offsets**: Invest in verified carbon offset programs
4. **Bus Travel**: Long-distance buses are surprisingly efficient per passenger
5. **Plan Ahead**: Combining multiple trips reduces overall travel frequency

The key is balancing convenience with environmental impact!""",
    "alternatives": """Excellent eco-friendly alternatives to driving include:

1. **Bicycles**: Perfect for distances under 10km, zero emissions
2. **E-bikes**: Extend your range to 20-30km with minimal energy use
3. **Public Transit**: Buses, trains, and metro systems
4. **Walking**: Ideal for short trips, completely sustainable
5. **Scooters/E-scooters**: Good for urban short-distance travel
6. **Ride-sharing**: When you must use a car, share the ride

Each mode has its place depending on distance, weather, and infrastructure!""",
    "reduce": """Here are proven strategies to reduce your carbon footprint:

1. **Track Your Trips**: Awareness is the first step (you're already doing this!)
2. **Combine Errands**: Plan routes to minimize total distance
3. **Choose Efficient Transport**: Match the mode to the trip distance
4. **Maintain Vehicles**: Well-maintained vehicles emit less
5. **Avoid Peak Hours**: Less idling means lower emissions
6. **Consider Timing**: Some trips can be eliminated or postponed

Small consistent changes create significant long-term impact!""",
    "default": """I'm here to help you make more sustainable travel choices! I can provide guidance on:

- Reducing commute emissions
- Sustainable long-distance travel options
- Eco-friendly alternatives to driving
- Understanding your carbon footprint
- Practical tips for daily travel

What specific aspect of sustainable travel would you like to explore?""",
}


def get_sage_response(message: str, history: List[ChatMessage]) -> str:
    """Generate S.A.G.E. response based on user message"""
    message_lower = message.lower()

    # Check for keywords and return appropriate response
    if any(word in message_lower for word in ["commute", "work", "daily", "regular"]):
        return SAGE_RESPONSES["commute"]
    elif any(word in message_lower for word in ["long", "distance", "travel", "trip", "vacation"]):
        return SAGE_RESPONSES["long-distance"]
    elif any(word in message_lower for word in ["alternative", "instead", "replace", "option"]):
        return SAGE_RESPONSES["alternatives"]
    elif any(word in message_lower for word in ["reduce", "lower", "decrease", "minimize", "less"]):
        return SAGE_RESPONSES["reduce"]
    elif any(word in message_lower for word in ["hello", "hi", "hey", "start"]):
        return """Hello! I'm S.A.G.E., your Sustainable Action Guidance Engine. I'm here to help you understand and reduce your carbon footprint through smarter travel choices.

I can help you with:
- Analyzing your commute options
- Finding sustainable alternatives
- Understanding emission impacts
- Planning eco-friendly trips

What would you like to know about sustainable travel?"""
    elif any(word in message_lower for word in ["thank", "thanks", "appreciate"]):
        return "You're welcome! Remember, every sustainable choice makes a difference. Feel free to ask me anything else about reducing your carbon footprint!"
    else:
        return SAGE_RESPONSES["default"]


@router.post("/chat", response_model=ChatResponse)
async def chat_with_sage(
    request: ChatRequest, current_user: User = Depends(get_current_user)
):
    """
    Chat with S.A.G.E. AI assistant for sustainable travel guidance
    """
    try:
        response = get_sage_response(request.message, request.conversation_history)
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate response: {str(e)}")
