from python_app.models import BusinessIdea, IdeaProfile
from python_app.scoring import score_idea


def test_budget_tiers_reward_matching_difficulty_levels():
    easy = BusinessIdea("Starter", "Local pilot", "Tech", "Easy", "Service")
    hard = BusinessIdea("Marketplace", "Scale platform", "Tech", "Hard", "Commission")

    assert score_idea(easy, IdeaProfile(budget="$1,000 \u2013 $10,000")) == 45
    assert score_idea(easy, IdeaProfile(budget="$50,000+")) == 35
    assert score_idea(hard, IdeaProfile(budget="$50,000+")) == 45
