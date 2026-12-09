from python_app.models import BusinessIdea, IdeaProfile
from python_app.scoring import score_idea


def test_comma_separated_skills_match_individually():
    idea = BusinessIdea("Health Studio", "A service using Python analytics", "Health", "Easy", "Services", ("Pilot",))
    multi_skill = IdeaProfile(skills="design, python, sales", industry="Health", audience="clinics")
    single_skill = IdeaProfile(skills="python", industry="Health", audience="clinics")
    assert score_idea(idea, multi_skill) == score_idea(idea, single_skill)
    assert score_idea(idea, multi_skill) == 70


def test_empty_tokens_and_delimiters_do_not_inflate_score():
    idea = BusinessIdea("Starter", "Simple offer", "General", "Hard", "Sales")
    assert score_idea(idea, IdeaProfile(skills=" , ; / ")) == 35
