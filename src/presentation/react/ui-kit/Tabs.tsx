// Tabs drawn as the atlas buttons, the chosen one gold (P4.1, sample_ranking.png). WAI-ARIA tabs:
// one tab in the Tab order, arrow keys and Home/End move between them, and the panel is labelled
// by its tab.
import { useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface TabItem<Id extends string> {
  readonly id: Id;
  readonly label: string;
}

export interface TabsProps<Id extends string> {
  readonly label: string;
  readonly tabs: readonly TabItem<Id>[];
  readonly selected: Id;
  readonly onSelect: (id: Id) => void;
  /** The selected tab's panel. */
  readonly children: ReactNode;
}

const keyOffsets: Readonly<Record<string, 'first' | 'last' | -1 | 1>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  Home: 'first',
  End: 'last',
};

export function Tabs<Id extends string>({
  label,
  tabs,
  selected,
  onSelect,
  children,
}: TabsProps<Id>) {
  const buttons = useRef(new Map<Id, HTMLButtonElement>());
  const tabId = (id: Id) => `tab-${id}`;
  const panelId = `tabpanel-${selected}`;

  const select = (id: Id) => {
    onSelect(id);
    buttons.current.get(id)?.focus();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const move = keyOffsets[event.key];
    if (move === undefined) return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === selected);
    const next =
      move === 'first'
        ? tabs[0]
        : move === 'last'
          ? tabs.at(-1)
          : tabs[(index + move + tabs.length) % tabs.length];
    if (next) select(next.id);
  };

  return (
    <div className="ui-tabs">
      <div className="ui-tabs__list" role="tablist" aria-label={label}>
        {tabs.map((tab) => {
          const active = tab.id === selected;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                if (element) buttons.current.set(tab.id, element);
                else buttons.current.delete(tab.id);
              }}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={active}
              aria-controls={active ? panelId : undefined}
              tabIndex={active ? 0 : -1}
              className={`game-button game-button--${active ? 'primary' : 'secondary'} ui-tabs__tab`}
              onClick={() => {
                select(tab.id);
              }}
              onKeyDown={onKeyDown}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(selected)}
        className="ui-tabs__panel"
      >
        {children}
      </div>
    </div>
  );
}
