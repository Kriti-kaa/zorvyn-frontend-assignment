import InsightsSection from '../components/insights/InsightsSection';

export default function InsightsPage() {
  return (
    <div>
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-gray-900">Insights</h1>
        <p className="text-sm text-gray-400 mt-0.5">Understand your spending patterns and habits</p>
      </div>
      <InsightsSection />
    </div>
  );
}
