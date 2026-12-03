import { registerComponent } from '../renderer/registry.js';
import Section from './Section.jsx';
import TextBlock from './TextBlock.jsx';
import Field from './Field.jsx';
import Card from './Card.jsx';
import ListBlock from './ListBlock.jsx';
import AlertBanner from './AlertBanner.jsx';
import DataTable from './DataTable.jsx';
import Chips from './Chips.jsx';

let registered = false;

export function registerAllComponents() {
  if (registered) return;
  registerComponent('section', Section);
  registerComponent('text', TextBlock);
  registerComponent('field', Field);
  registerComponent('card', Card);
  registerComponent('list', ListBlock);
  registerComponent('alert', AlertBanner);
  registerComponent('table', DataTable);
  registerComponent('chips', Chips);
  registered = true;
}
