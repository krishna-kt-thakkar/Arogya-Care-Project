import { Link } from 'react-router-dom';
import { Card, Page, Scene } from '../ui';
import ChatPanel from '../components/chat/ChatPanel';
import './part3.css';

export default function AIAssistantPage() {
  return (
    <Page title="Health assistant">
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Scene kind="brain" />
      <Card><ChatPanel mode="assistant" intro="General health information only." /></Card>
    </Page>
  );
}
