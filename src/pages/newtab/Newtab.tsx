import { useState } from 'react';
import { WidgetGrid } from '@src/grid/WidgetGrid';
import { ControlPanel } from '@src/grid/ControlPanel';
import { AddWidgetModal } from '@src/grid/AddWidgetModal';
import { useWidgetManager } from '@src/grid/useWidgetManager';
import { registerWidget } from '@src/grid/registry';
import { SimplePanel } from '@src/grid/widgets/SimplePanel';
import { CounterWidget } from '@src/grid/widgets/Counter';

import './NewTab.css';
import './custom.css';


registerWidget(SimplePanel);
registerWidget(CounterWidget);


export default function Newtab() {
	const gridWidth = 1200;
	const columns = 6;

	const { manager, addWidget, removeWidget, handleLayoutChange, loaded } = useWidgetManager(columns);
	const [editMode, setEditMode] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);

	if (!loaded) {
		return <div className="App"><div className="loading">Loading...</div></div>;
	}

	return (
		<div className="App">
			<div className="grid-parent" style={{ width: `${gridWidth}px` }}>
				<ControlPanel
					editMode={editMode}
					onToggleEdit={() => setEditMode(m => !m)}
					onAddWidget={() => setModalOpen(true)}
				/>
				<WidgetGrid
					width={gridWidth}
					cols={columns}
					rowHeight={150}
					manager={manager}
					editMode={editMode}
					onLayoutChange={handleLayoutChange}
					onRemoveWidget={removeWidget}
				/>
			</div>
			<AddWidgetModal
				open={modalOpen}
				onClose={() => setModalOpen(false)}
				onAdd={(classId) => addWidget(classId)}
			/>
		</div>
	);
}
