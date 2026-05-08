import { getWidgetTypeEntries } from './registry';
import './AddWidgetModal.css';


interface AddWidgetModalProps {
	open: boolean;
	onClose: () => void;
	onAdd: (classId: string) => void;
}


export function AddWidgetModal({ open, onClose, onAdd }: AddWidgetModalProps) {
	if (!open) return null;

	const types = getWidgetTypeEntries();

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal-content" onClick={e => e.stopPropagation()}>
				<div className="modal-header">
					<h2>Add Widget</h2>
					<button className="modal-close" onClick={onClose}>&times;</button>
				</div>
				<div className="modal-body">
					{types.length === 0 && (
						<p className="modal-empty">No widget types available.</p>
					)}
					{types.map(type => (
						<button
							key={type.classId}
							className="widget-type-card"
							onClick={() => {
								onAdd(type.classId);
								onClose();
							}}
						>
							<div className="widget-type-name">{type.displayName}</div>
							<div className="widget-type-desc">{type.description}</div>
						</button>
					))}
				</div>
			</div>
		</div>
	);
}
