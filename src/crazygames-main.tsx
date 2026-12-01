import { createRoot } from 'react-dom/client';
import { FruitSliceGameView } from './components/FruitSliceGameView';
import './index.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Missing game root element');
}

createRoot(root).render(
  <FruitSliceGameView
    onExitToSite={() => window.location.reload()}
    showExitButton={false}
  />
);
