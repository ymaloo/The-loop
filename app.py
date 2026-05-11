"""
The Loop Wardrobe - Streamlit wrapper
Serves the static HTML site through Streamlit for easy sharing via Streamlit Community Cloud.
"""
import streamlit as st
import base64
from pathlib import Path

st.set_page_config(
    page_title="The Loop Wardrobe | Suscripción Circular de Moda Infantil",
    page_icon="♻️",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Hide ALL Streamlit chrome for a clean presentation
st.markdown("""
<style>
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
    .block-container {
        padding: 0 !important;
        max-width: 100% !important;
    }
    .stApp {
        background: #121413;
    }
    iframe {
        border: none !important;
    }
    /* Remove padding from the element container */
    .element-container {
        padding: 0 !important;
        margin: 0 !important;
    }
    .stVerticalBlock {
        gap: 0 !important;
    }
</style>
""", unsafe_allow_html=True)

# --- Helper: encode image to base64 data URI ---
def img_to_data_uri(filepath):
    data = Path(filepath).read_bytes()
    b64 = base64.b64encode(data).decode()
    ext = Path(filepath).suffix.lower()
    mime = "image/png" if ext == ".png" else "image/jpeg"
    return f"data:{mime};base64,{b64}"

# --- Load assets ---
base = Path(__file__).parent

# Encode images
images = {}
for img_file in base.glob("*.png"):
    images[img_file.name] = img_to_data_uri(img_file)

# Load CSS
css_content = (base / "style.css").read_text(encoding="utf-8")

# Load JS
js_content = (base / "main.js").read_text(encoding="utf-8")

# Load HTML and replace image references with base64
html_content = (base / "index.html").read_text(encoding="utf-8")

# Replace image src attributes with base64 data URIs
for filename, data_uri in images.items():
    html_content = html_content.replace(f'src="{filename}"', f'src="{data_uri}"')

# Remove external CSS link and inject inline — with iframe fix for hero
iframe_fix_css = """
/* === IFRAME FIX: override vh-based hero inside Streamlit iframe === */
.hero {
    min-height: 850px !important;
    height: auto !important;
}
.hero-bg {
    height: 100% !important;
}
.hero-img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    object-position: center 30% !important;
}
"""

html_content = html_content.replace(
    '<link rel="stylesheet" href="style.css">',
    f'<style>{css_content}\n{iframe_fix_css}</style>'
)

# Remove external JS script and inject inline
html_content = html_content.replace(
    '<script src="main.js"></script>',
    f'<script>{js_content}</script>'
)

# Use a large but reasonable height
st.components.v1.html(html_content, height=8000, scrolling=True)
