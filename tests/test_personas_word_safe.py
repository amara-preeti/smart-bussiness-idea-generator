from python_app.personas import build_persona


def test_build_persona_truncates_on_word_boundary_and_tailors_signal():
    context = "reduce onboarding friction for distributed engineering squads working across timezones"
    persona = build_persona("engineering managers", context)
    assert "engineering managers" in persona.buying_signal
    assert len(persona.needs[-1]) <= 80
    assert not persona.needs[-1].endswith("timezon")
