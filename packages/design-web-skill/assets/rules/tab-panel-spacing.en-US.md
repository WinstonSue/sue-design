# Tabs panel spacing

## Default spacing

- Allow one `padding` token (16px) between the tab bar and the panel content, including any gap already supplied by the host. Keep the vertical spacing between content groups consistent.
- Align the panel with the content edge of an already padded Card or page. Use `padding` for the inline inset when the parent supplies none.
- Use a full-bleed edge only along the requested axis. Let wide tables scroll inside their own containers and preserve the panel's vertical reading order.

## Implementation requirements

- Apply the spacing through a public panel semantic class or an explicit content wrapper.
- Keep a consistent content start across tabs and preserve their focus, keyboard behavior, and visibility semantics. Look up `component.tabs.implementation` for the host framework.
