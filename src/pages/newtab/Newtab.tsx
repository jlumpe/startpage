import { SimplePanel, simplePanel } from './widgets/SimplePanel';
import { TodoistWidget } from './widgets/todoist';
import { MyGrid, LayoutItem } from './grid';

export default function Newtab() {

	const gridWidth = 1500;


	const items: (LayoutItem | React.ReactElement)[] = [

		// {
		// 	minW: 2,
		// 	minH: 2,
		// 	content: (<TodoistWidget/>),
		// },

		simplePanel({
			i: "foo",
			title: "Welcome",
			children: (<>
				<div className="text-4xl mb-2">72°F</div>
				<div>Partly Cloudy</div>
			</>),
			w: 2,
			h: 2,
			minW: 1,
			minH: 1,
			maxW: 3,
			maxH: 3,
		}),

		simplePanel({
			title: "Calendar",
			children: (<>
				<div className="text-2xl mb-2">November 1</div>
				<div>No events today</div>
			</>),
		}),

		simplePanel({
			title: "Tasks",
			children: (<>
				<ul className="text-left space-y-1">
					<li>Complete project proposal</li>
					<li>Review pull requests</li>
					<li>Team meeting at 3pm</li>
				</ul>
			</>),
		}),

		simplePanel({
			title: "Notes",
			children: (<>
				<div className="text-sm text-left">
					Quick notes and reminders go here. This is a placeholder for your important information.
				</div>
			</>),
		}),

		simplePanel({
			title: "News",
			children: (<>
				<div className="text-sm text-left space-y-2">
					<div>Latest headlines will appear here</div>
					<div>Technology updates</div>
				</div>
			</>),
		}),

		simplePanel({
			title: "Stats",
			children: (<>
				<div className="text-2xl mb-2">42</div>
				<div>Tasks completed this week</div>
			</>),
		}),
	]


	return (
		<div className="App">
			<div className="grid-parent" style={{ width: `${gridWidth}px` }}>
				<MyGrid
					width={gridWidth}
					cols={6}
					rowHeight={250}
					compactType={null}
					items={items}
				/>
			</div>
		</div>
	);
}
