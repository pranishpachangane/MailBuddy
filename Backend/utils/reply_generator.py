import os
import asyncio
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

class ReplySuggestions(BaseModel):
    suggestions: list[str] = Field(description="A list of 3 distinct reply suggestions")

def get_reply_generator_chain():
    """
    Creates and returns the LangChain reply generation chain.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY not found in environment variables")

    # Using gemini-1.5-flash for better stability and rate limits on free tier
    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash-lite", google_api_key=api_key, temperature=0.7)

    parser = JsonOutputParser(pydantic_object=ReplySuggestions)

    template = """
    You are an intelligent email assistant. Your task is to generate 3 short, professional, and distinct reply suggestions for the following email.
    
    The suggestions should assume the role of the recipient answering the sender.
    
    - Option 1: A positive or confirming response.
    - Option 2: A negative or declining response (polite).
    - Option 3: A neutral or clarifying question response.

    Keep them concise (under 15 words) and natural.

    Sender: {sender}
    Subject: {subject}
    Body: {body}

    {format_instructions}
    """

    prompt = PromptTemplate(
        template=template,
        input_variables=["sender", "subject", "body"],
        partial_variables={"format_instructions": parser.get_format_instructions()}
    )

    # Use pipe operator to create the chain
    chain = prompt | llm | parser
    return chain

async def generate_reply_suggestions(sender: str, subject: str, body: str) -> list[str]:
    """
    Generates reply suggestions for an email.
    """
    try:
        chain = get_reply_generator_chain()
        
        # Truncate body to avoid excessive token usage and processing time
        truncated_body = body[:8000] if body else ""

        # Increased timeout to 60 seconds to accommodate slower model responses
        result = await asyncio.wait_for(chain.ainvoke({
            "sender": sender,
            "subject": subject,
            "body": truncated_body
        }), timeout=60.0)
        
        # Ensure we extract the list correctly based on Pydantic definition
        suggestions = result.get("suggestions", [])
        
        # Fallback if suggestions is None
        if not suggestions:
            return []
            
        return suggestions
        
    except asyncio.TimeoutError:
        print(f"Reply Generation Timed Out for subject: {subject}")
        return []
        
    except Exception as e:
        print(f"Reply Generation error: {e}")
        return []
