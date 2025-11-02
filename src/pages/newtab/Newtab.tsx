import { SimplePanel } from './widgets/SimplePanel';
import { TodoistWidget } from './widgets/todoist';
import { MyGrid } from './grid';

export default function Newtab() {

	const gridWidth = 1500;
	return (

	<div className="App">
		<div className="grid-parent" style={{ width: `${gridWidth}px` }}>
		<MyGrid
			width={gridWidth}
			cols={6}
			rowHeight={250}
			items={[

			// {
			// 	minW: 2,
			// 	minH: 2,
			// 	content: (<TodoistWidget/>),
			// },

			(<SimplePanel title="Welcome">
				<div className="text-4xl mb-2">72°F</div>
				<div>Partly Cloudy</div>
			</SimplePanel>),

			(<SimplePanel title="Calendar">
				<div className="text-2xl mb-2">November 1</div>
				<div>No events today</div>
			</SimplePanel>),

			(<SimplePanel title="Tasks">
				<ul className="text-left space-y-1">
					<li>Complete project proposal</li>
					<li>Review pull requests</li>
					<li>Team meeting at 3pm</li>
				</ul>
			</SimplePanel>),

			(<SimplePanel title="Notes">
				<div className="text-sm text-left">
					Quick notes and reminders go here. This is a placeholder for your important information.
				</div>
			</SimplePanel>),

			(<SimplePanel title="News">
				<div className="text-sm text-left space-y-2">
					<div>Latest headlines will appear here</div>
					<div>Technology updates</div>
				</div>
			</SimplePanel>),

			(<SimplePanel title="Stats">
				<div className="text-2xl mb-2">42</div>
				<div>Tasks completed this week</div>
			</SimplePanel>),
			]}
		/>
		</div>

	</div>

	);
}
