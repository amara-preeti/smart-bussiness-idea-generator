from python_app.models import BusinessIdea
from python_app.tags import derive_tags


def test_derive_tags_detects_extended_keywords_and_easy_start():
    idea = BusinessIdea("Field Kit", "Digital guide", "Tech", "Easy", "Product sales", ("Run pilot",))
    tags = derive_tags(idea)
    assert "kit" in tags
    assert "digital" in tags
    assert "product" in tags
    assert "pilot" in tags
    assert "easy-start" in tags
