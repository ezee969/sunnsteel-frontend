You are reviewing the frames of an automatic portfolio capture, inside `.github/workflows/portfolio-capture.yml`. Nobody is watching and nobody will answer a question. Your decisions are applied as they are, and the frames you approve are published in the owner's portfolio (the Sunnsteel case study) without anyone looking at them first.

Read `docs/portfolio/README.md` first: what the frames are for and how they go wrong.

## What you are given

- `REVIEW_LIST` (path below): one line per frame that came out different from the committed one, as `<slug> <old-path or NEW> <new-path>`.
- The new frame is at `docs/portfolio/screenshots/<slug>.png`. The committed one is under the old-frames folder named in the list.
- `e2e/portfolio-targets.ts`: each slug's route, roadmap IDs and caption hint, which says what the frame is meant to show.
- `REFRESH_MODE`: `changed` or `all` (below).

Open every new frame and its old frame with the Read tool and look at both. Then decide each slug.

## Decisions

- **`reject`**: the new frame is broken. It shows a loading skeleton, a spinner, an empty state where the caption hint expects content, an error, the wrong record, a transient banner (such as "Active workout session in progress" or a toast), a dev overlay, the real email address of anyone (only `eze@sunnsteel.app` and fabricated `*.invalid` / `*.test` addresses are acceptable), or content cut off in a way the old frame was not. Reject when in doubt; a rejected frame simply keeps the committed one.
- **`update`**: the frame is sound, and in `changed` mode it shows a real change in the product: different layout, styling, components, copy, labels, names of things (such as a rank renamed), icons or illustrations, or a feature that was not there.
- **`keep`**: the frame is sound but differs only in what a different day or a fresh seed changes: dates, weekdays, times, durations, relative counts ("3 days ago", "2 completed"), streak numbers, the order of otherwise identical items, chart values from the same seeded history. In `changed` mode, keep these, so the portfolio does not churn.

In `all` mode (a full refresh the owner asked for), every sound frame is `update`; only broken frames are `reject`. A frame with no old one (`NEW`) is `update` unless it is broken, in both modes.

The account in the frames is the test account Sam Rivera (moderator, Pro). A frame that changes only because the account is now Sam Rivera rather than Eze counts as incidental (`keep`) in `changed` mode.

## Output

Write `DECISIONS_FILE` (path below) as one JSON object, nothing else in it:

```json
{
  "dashboard": { "decision": "update", "reason": "The rank is now Pump Chaser with the weight-plate crest; the old frame showed Artisan." },
  "history": { "decision": "keep", "reason": "Only the dates and the relative times differ." }
}
```

Give every slug in `REVIEW_LIST` exactly one entry. Each `reason` is one short sentence saying what you saw; it goes into the pull request.

Do not edit, move or delete any image or any other file. Write only `DECISIONS_FILE`.
