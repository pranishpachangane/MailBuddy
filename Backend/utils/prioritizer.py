import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser

# Define available priorities
AVAILABLE_PRIORITIES = ["High", "Medium", "Low"]

def get_prioritization_chain():
    """
    Creates and returns the LangChain prioritization chain.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY not found in environment variables")

    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash-lite", google_api_key=api_key, temperature=0)

    template = """
    You are an intelligent email assistant. Your task is to assign a priority level to the following email.
    
    Priority Levels:
    - High: Urgent, time-sensitive, important verification codes, job offers, or messages from boss/VIPs.
    - Medium: Work-related but not urgent, personal correspondence, shipping updates.
    - Low: Newsletters, promotions, social complications, spam, receipts.

    Analyze the subject, sender, and body carefully.

    Sender: {sender}
    Subject: {subject}
    Body: {body}

    Return ONLY one of the following words: High, Medium, Low.
    Do not include any other text or explanation.
    """

    prompt = PromptTemplate(
        template=template,
        input_variables=["sender", "subject", "body"]
    )

    chain = prompt | llm | StrOutputParser()
    return chain

async def prioritize_email_content(sender: str, subject: str, body: str) -> str:
    """
    Prioritizes an email based on its sender, subject, and body.
    """
    try:
        chain = get_prioritization_chain()
        # Truncate body to avoid token limits if necessary, though Gemini has huge context
        raw_priority = await chain.ainvoke({
            "sender": sender,
            "subject": subject,
            "body": body[:5000] # Safe limit
        })
        
        print(f"DEBUG: Raw AI Priority Output: '{raw_priority}'")

        # Clean up result: Remove non-alphanumeric (like *) and spaces
        import re
        clean_priority = re.sub(r'[^a-zA-Z]', '', raw_priority).strip().title()
        
        # Handle simple mapping if the LLM gets chatty
        if "High" in clean_priority:
            return "High"
        elif "Low" in clean_priority:
            return "Low"
        elif "Medium" in clean_priority:
            return "Medium"
        
        if clean_priority not in AVAILABLE_PRIORITIES:
             print(f"DEBUG: Fallback triggered. Cleaned: '{clean_priority}' not in {AVAILABLE_PRIORITIES}")
             return "Medium" # Default fallback
             
        return clean_priority

    except Exception as e:
        if "429" in str(e):
            print(f"Prioritization Rate Limit Hit: {e}")
            # Optional: could implement infinite retry here, but for now just log it
        else:
            print(f"Prioritization error: {e}")
        return "Medium"
