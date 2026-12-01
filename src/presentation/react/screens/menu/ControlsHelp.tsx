// How to play, on the main menu (SC-01, GP-06): every action and command with its keys, read from
// the bindings, so the help never disagrees with the game.
import { actionLabels, commandLabels, keyLabels } from '../../../../content/input/control-labels';
import { keyBindings } from '../../../../content/input/key-bindings';
import { controlActions, gameCommands } from '../../../../domain/control/control-action';

const rows = [
  ...controlActions.map((action) => ({
    label: actionLabels[action],
    keys: keyBindings.actions[action],
  })),
  ...gameCommands.map((command) => ({
    label: commandLabels[command],
    keys: keyBindings.commands[command],
  })),
];

export function ControlsHelp() {
  return (
    <table className="controls-help">
      <caption>Controls</caption>
      <tbody>
        {rows.map(({ label, keys }) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>
              {keys.map((code, index) => (
                <span key={code}>
                  {index > 0 && ' / '}
                  <kbd>{keyLabels[code] ?? code}</kbd>
                </span>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
