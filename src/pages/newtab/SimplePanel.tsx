
export default function SimplePanel(props: { title: string, children: React.ReactNode }) {
	return (
		<div className="widget-panel">
			<h3 className="widget-title">{props.title}</h3>
			<div className="widget-content">{props.children}</div>
		</div>
	)
}
