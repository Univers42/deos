# Calibration anchors

The visual-critic reads every `*.md` file in this folder **before** scoring. Anchors come from **human disagreement** with a review (`/calibrate`); each one becomes a short rule the critic can apply. Seed anchors below are the harness author's starting calibration, derived from the research (Anthropic harness article; research/02, 06, 07). Replace or extend them with real human judgements.

## Seed anchors
1. **"Clean and correct" scores 5–6 on art direction, not 8.** It renders, it's tidy, and it uses a decent font, but the mood is generic. An 8 needs every section to reinforce one specific mood and needs a signature moment.
2. **Uniform card grids cap originality at 5** unless the direction explicitly calls for a catalogue. Execution quality does not raise the cap.
3. **A gradient blob or a CSS shape standing in for imagery caps imagery at 3.** Real art-directed imagery, whether photographed, rendered or generative and on-brief, starts at 6.
4. **Typography below 3× display-to-body contrast on desktop rarely exceeds 6.** Premium editorial and architectural work usually sits at 5–8×.
5. **Motion that is only fade-up on scroll caps interaction at 5.** Motion with a language (tokens, choreography) and one meaningful scroll moment reaches 7–8, provided reduced motion is respected.
6. **A mobile composition that is only the desktop layout stacked caps composition at 6**, even when it's tidy.
7. **One visible defect the critic noticed is a finding.** "Minor" and "overall nice" are not reasons to drop it (Anthropic: evaluators talk themselves out of real issues).
