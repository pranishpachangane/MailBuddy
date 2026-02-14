import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser

# Define available categories
AVAILABLE_CATEGORIES = [
    "Work",
    "Personal",
    "Urgent",
    "Spam",
    "Newsletter",
    "Finance",
    "Social",
    "Receipts",
    "Travel",
    "Other"
]

def get_categorization_chain():
    """
    Creates and returns the LangChain categorization chain.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY not found in environment variables")

    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash-lite", google_api_key=api_key, temperature=0)

    template = """
    You are an intelligent email assistant. Your task is to categorize the following email into exactly one of these categories:
    {categories}

    Analyze the subject and body of the email carefully.

    Email Subject: {subject}
    Email Body: {body}

    Return ONLY the category name from the list above. Do not include any other text or explanation.
    If the email fits multiple categories, choose the most relevant one.
    """

    prompt = PromptTemplate(
        template=template,
        input_variables=["subject", "body"],
        partial_variables={"categories": ", ".join(AVAILABLE_CATEGORIES)}
    )

    chain = prompt | llm | StrOutputParser()
    return chain

async def categorize_email_content(subject: str, body: str) -> str:
    """
    Categorizes an email based on its subject and body.
    """
    try:
        chain = get_categorization_chain()
        category = await chain.ainvoke({"subject": subject, "body": body})
        
        # Clean up result
        category = category.strip()
        
        # Fallback if LLM hallucinates a category
        if category not in AVAILABLE_CATEGORIES:
             # Basic heuristic or default
             return "Other"
             
        return category
    except Exception as e:
        if "429" in str(e) or "ResourceExhausted" in str(e):
             print(f"Categorization Rate Limit Hit: {e}")
        else:
             print(f"Categorization error: {e}")
        # In case of error, return a safe default or re-raise
        return "Other"
