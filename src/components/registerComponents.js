import { registerComponent } from '../renderer/registry.js';
import Section from './Section.jsx';
import TextBlock from './TextBlock.jsx';
import Field from './Field.jsx';
import Card from './Card.jsx';

let registered = false;

export function registerAllComponents() {
  if (registered) return;
  registerComponent('section', Section);
  registerComponent('text', TextBlock);
  registerComponent('field', Field);
  registerComponent('card', Card);
  registered = true;
}
