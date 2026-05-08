import './ControlPanel.css';


interface ControlPanelProps {
	editMode: boolean;
	onToggleEdit: () => void;
	onAddWidget: () => void;
}


export function ControlPanel({ editMode, onToggleEdit, onAddWidget }: ControlPanelProps) {
	return (
		<div className="control-panel">
			<button
				className={`control-btn ${editMode ? 'active' : ''}`}
				onClick={onToggleEdit}
			>
				{editMode ? 'Done' : 'Edit'}
			</button>
			<button
				className="control-btn control-btn-add"
				onClick={onAddWidget}
			>
				+ Add Widget
			</button>
		</div>
	);
}
