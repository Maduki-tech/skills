# Report JSON Schema

Replace `__REPORT_DATA__` in `assets/report-template.html` with a single JSON object matching this structure:

```json
{
  "title": "Order event decoupling",
  "repo": "orders-service",
  "summary": "Replace direct mailer calls in OrderService with an EventBus.",
  "risk": "Low | Medium | High",
  "reversibility": "Easy | Moderate | Hard",
  "graph": {
    "layers": ["Entrypoints", "Core", "Data"],
    "nodes": [
      { "id": "OrderController", "layer": 0, "status": "Unchanged", "sublabel": "OrderController.ts" },
      { "id": "OrderService", "layer": 1, "status": "Rewired", "sublabel": "OrderService.ts" },
      { "id": "LegacyMailer", "layer": 2, "status": "Removed", "sublabel": "LegacyMailer.ts" },
      { "id": "EventBus", "layer": 2, "status": "Added", "sublabel": "EventBus.ts" }
    ],
    "edges": [
      { "from": "OrderController", "to": "OrderService", "label": "create()", "status": "Unchanged" },
      { "from": "OrderService", "to": "LegacyMailer", "label": "send()", "status": "Removed" },
      { "from": "OrderService", "to": "EventBus", "label": "emit()", "status": "Added" }
    ]
  },
  "components": [
    {
      "name": "OrderService",
      "path": "src/OrderService.ts",
      "status": "Rewired",
      "currentRole": "Creates orders and sends confirmation emails directly",
      "change": "Publish OrderCreated event to EventBus",
      "impact": "Decouples order persistence from email delivery"
    }
  ],
  "tradeoffs": {
    "save": [{ "title": "Drop direct mailer dependency", "detail": "OrderService no longer imports or mocks LegacyMailer." }],
    "leaveBehind": [{ "title": "Synchronous failure signal", "detail": "Callers no longer see email errors on create()." }],
    "better": [{ "title": "Isolated email failures", "detail": "Mailer outages stay outside the order write path." }],
    "worse": [{ "title": "Indirect control flow", "detail": "Tracing email delivery requires following EventBus subscribers." }]
  },
  "migrationSteps": [
    "Add EventBus and register the email subscriber.",
    "Rewire OrderService to emit OrderCreated and remove LegacyMailer."
  ],
  "decisions": [
    { "question": "Keep audit logging synchronous?", "options": "Direct call vs. EventBus subscriber" }
  ],
  "recommendation": "Proceed with EventBus for email while keeping audit logging synchronous."
}
```

## Copy limits

Keep copy scannable:
- `summary`: 1 sentence (max 22 words).
- `components[].currentRole`, `change`, `impact`: single short fragment (max 12 words each).
- `tradeoffs.*`: at most 3 items per quadrant; put the takeaway in `title` (4 to 8 words) and keep `detail` to 1 short sentence tied to code.
- `migrationSteps`: 3 to 5 short ordered steps.
- `decisions`: 1 to 3 concrete forks (omit or leave empty if none).
- `recommendation`: 1 to 2 short sentences.

## Allowed statuses

- `graph.nodes[].status` and `components[].status`: `Added`, `Rewired`, `Removed`, `Unchanged`, `Warning`.
- `graph.edges[].status`: `Added`, `Removed`, `Unchanged`.
