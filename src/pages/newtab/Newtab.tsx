import { SimplePanel, simplePanel } from '@src/grid/widgets/SimplePanel';
import { LayoutItem } from '@src/grid/base';
import { MyGrid } from '@src/grid/MyGrid';
import { iframeWidget } from '@src/grid//widgets/iframe';
import { topSitesWidget } from '@src/grid/widgets/topSites';

import '@pages/newtab/custom.css';


export default function Newtab() {

	const gridWidth = 2000;

	const items: (LayoutItem | React.ReactElement)[] = [

		// Todoist
		iframeWidget({
			src: 'https://app.todoist.com/app/project/personal-6CrfC2mj2W7q9fhW',
			title: 'Todoist Widget',
			className: 'widget-todoist',
			minW: 2,
			minH: 2,
			x: 0,
			y: 0,
		}),

		// Google Calendar
		iframeWidget({
			src: 'https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FLos_Angeles&showPrint=0&mode=AGENDA&showCalendars=0&showTz=0&title&showTitle=0&src=bWpsdW1wZUBnbWFpbC5jb20&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&src=amFyZWRAamFyZWRsdW1wZS5jb20&color=%23f4511e&color=%23e4c441&color=%23039be5',
			title: 'Google Calendar',
			className: 'widget-gcal',
			minW: 2,
			minH: 2,
			x: 4,
			y: 0,
		}),

		// Top sites
		topSitesWidget({
			maxSites: 12,
			w: 2,
			h: 2,
			x: 2,
			y: 0,
		}),

		simplePanel({
			i: "foo",
			title: "Welcome",
			children: (<>
				<div className="text-4xl mb-2">72°F</div>
				<div>Partly Cloudy</div>
			</>),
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
					cols={8}
					rowHeight={250}
					// compactType={null}
					items={items}
				/>
			</div>
		</div>
	);
}
