import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    DiagramModule, DiagramComponent, NodeModel, ConnectorModel, NodeConstraints, ConnectorConstraints,
    PortVisibility, DiagramTools, RulerSettingsModel, ScrollSettingsModel, SnapSettingsModel
} from '@syncfusion/ej2-angular-diagrams';
import { DropDownListModule, ChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

/**
 * Mouse Wheel Scroll Step
 * Scenario: a warehouse floor plan larger than the viewport, shown with rulers.
 *
 * TODO (local testing): the scroll step lines are commented out until the local
 *       @syncfusion/ej2-diagrams / ej2-angular-diagrams packages with the new feature are added.
 *       Search for "TODO: scroll step" and uncomment those lines (2 places).
 *       `mouseWheelScrollStep` is a placeholder; rename it to the final API name if it differs.
 */

interface Swatch { fill: string; stroke: string; }
interface BoxOptions {
    zone?: boolean;
    bold?: boolean;
    fontSize?: number;
    ports?: { id: string; x: number; y: number }[];
}

const PALETTE: { [key: string]: Swatch } = {
    dock: { fill: 'rgba(15,108,189,0.10)', stroke: '#0f6cbd' },
    rack: { fill: 'rgba(96,94,92,0.08)', stroke: '#8a8886' },
    cold: { fill: 'rgba(0,153,188,0.12)', stroke: '#0099bc' },
    pack: { fill: 'rgba(16,124,16,0.10)', stroke: '#107c10' },
    office: { fill: 'rgba(135,100,184,0.10)', stroke: '#8764b8' },
    zone: { fill: 'transparent', stroke: '#a19f9d' }
};

const LOCKED_NODE: NodeConstraints =
    NodeConstraints.Default & ~NodeConstraints.Drag & ~NodeConstraints.Resize & ~NodeConstraints.Rotate;
const LOCKED_CONNECTOR: ConnectorConstraints =
    ConnectorConstraints.Default & ~ConnectorConstraints.Drag &
    ~ConnectorConstraints.DragSourceEnd & ~ConnectorConstraints.DragTargetEnd;

@Component({
    selector: 'control-content',
    standalone: true,
    imports: [DiagramModule, DropDownListModule, ButtonModule],
    templateUrl: './mouse-wheel-scroll-step.component.html',
    styleUrls: ['./mouse-wheel-scroll-step.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class MouseWheelScrollStepComponent {
    @ViewChild('diagram')
    public diagram: DiagramComponent;
    public scrollStep: number = 10;

    public nodes: NodeModel[] = [];
    public connectors: ConnectorModel[] = [];

    public tool: DiagramTools = DiagramTools.SingleSelect;
    public rulerSettings: RulerSettingsModel = { showRulers: true };
    public snapSettings: SnapSettingsModel = {
        horizontalGridlines: { lineColor: '#ededed' },
        verticalGridlines: { lineColor: '#ededed' }
    };
    public scrollSettings: ScrollSettingsModel = {
        scrollLimit: 'Infinity',
        mouseWheelScrollStep: 10
    };

    public stepOptions: { text: string; value: number }[] = [
        { text: '10 px – default', value: 10 },
        { text: '25 px', value: 25 },
        { text: '50 px ', value: 50 },
        { text: '100 px', value: 100 },
        { text: '200 px – fast', value: 200 }
    ];
    public stepFields: Object = { text: 'text', value: 'value' };

    // Viewport readout
    public horizontalOffset: number = 0;
    public verticalOffset: number = 0;
    public zoom: number = 100;

    constructor() {
        this.buildFloorPlan();
    }

    /** Updates the scroll step when a value is picked in the dropdown. */
    public onStepChange(args: ChangeEventArgs): void {
        if (args.value == null || !this.diagram) {
            return;
        }
        this.scrollStep = Number(args.value);
        this.diagram.scrollSettings.mouseWheelScrollStep = this.scrollStep;
        this.diagram.dataBind();

        console.log(
            'Updated scroll step:',
            this.diagram.scrollSettings.mouseWheelScrollStep
        );
    }

    /** Refreshes the offsets shown in the property panel. */
    public updateReadout(): void {
        if (!this.diagram) { return; }
        const settings: ScrollSettingsModel = this.diagram.scrollSettings;
        this.horizontalOffset = Math.round(settings.horizontalOffset ?? 0);
        this.verticalOffset = Math.round(settings.verticalOffset ?? 0);
        this.zoom = Math.round((settings.currentZoom || 1) * 100);
    }

    public resetView(): void {
        this.diagram.reset();
        this.updateReadout();
    }

    // ---------------------------------------------------------------------------------------------
    // Floor plan data. All positions are multiples of 50 so the ruler ticks line up with the layout.
    // ---------------------------------------------------------------------------------------------
    private buildFloorPlan(): void {
        // Zones
        this.box('receiving', 50, 50, 900, 250, 'RECEIVING', PALETTE.zone, { zone: true });
        this.box('storage', 50, 350, 1350, 850, 'BULK STORAGE  ·  AISLES A–F', PALETTE.zone, { zone: true });
        this.box('coldZone', 1450, 350, 500, 450, 'COLD STORAGE  (2–8 °C)', PALETTE.zone, { zone: true });
        this.box('dispatch', 50, 1250, 1900, 300, 'PACKING & DISPATCH', PALETTE.zone, { zone: true });

        // Receiving
        for (let d = 1; d <= 4; d++) {
            this.box('dock' + d, 100 + (d - 1) * 200, 100, 150, 100, 'Inbound Dock ' + d, PALETTE.dock);
        }
        this.box('qc', 100, 220, 350, 50, 'Quality Check', PALETTE.pack);
        this.box('staging', 500, 220, 400, 50, 'Inbound Staging', PALETTE.rack, { ports: [{ id: 'b', x: 0.5, y: 1 }] });
        this.box('office', 1000, 100, 400, 200, 'Warehouse Office', PALETTE.office, { bold: true });
        this.box('chargers', 1450, 100, 500, 200, 'Forklift Charging Bay', PALETTE.office);

        // Racks: 6 aisles × 8 bays, with a cross-aisle after bay 4
        ['A', 'B', 'C', 'D', 'E', 'F'].forEach((aisle: string, a: number) => {
            for (let b = 0; b < 8; b++) {
                const bay: string = '0' + (b + 1);
                this.box('rack' + aisle + bay, 100 + b * 150 + (b >= 4 ? 50 : 0), 400 + a * 130, 100, 50,
                    aisle + '-' + bay, PALETTE.rack,
                    { fontSize: 11, ports: [{ id: 'r', x: 1, y: 0.5 }, { id: 'b', x: 0.5, y: 1 }] });
            }
        });

        // Cold storage and returns
        this.box('chiller1', 1500, 400, 175, 150, 'Chiller 1\nDairy', PALETTE.cold);
        this.box('chiller2', 1725, 400, 175, 150, 'Chiller 2\nProduce', PALETTE.cold);
        this.box('freezer', 1500, 600, 400, 150, 'Freezer  (−18 °C)', PALETTE.cold, { bold: true });
        this.box('returns', 1450, 850, 500, 350, 'Returns Processing', PALETTE.rack);

        // Packing and dispatch
        for (let p = 1; p <= 4; p++) {
            this.box('pack' + p, 100 + (p - 1) * 200, 1300, 150, 100, 'Packing Station ' + p, PALETTE.pack,
                { ports: [{ id: 't', x: 0.5, y: 0 }] });
        }
        this.box('label', 100, 1450, 750, 50, 'Labelling & Weighing Line', PALETTE.pack,
            { ports: [{ id: 'r', x: 1, y: 0.5 }] });
        for (let s = 1; s <= 4; s++) {
            this.box('out' + s, 950 + (s - 1) * 250, 1350, 200, 150, 'Outbound Dock ' + s, PALETTE.dock,
                { ports: [{ id: 'l', x: 0, y: 0.5 }] });
        }

        // Material flow
        this.connectors = [
            this.flow('putAway', 'staging', 'b', 'rackA04', 'r', 'Put-away'),
            this.flow('pick', 'rackF04', 'b', 'pack3', 't', 'Pick'),
            this.flow('ship', 'label', 'r', 'out1', 'l', 'Dispatch')
        ];
    }

    private box(id: string, x: number, y: number, w: number, h: number, text: string, c: Swatch, o: BoxOptions = {}): void {
        this.nodes.push({
            id, width: w, height: h, offsetX: x + w / 2, offsetY: y + h / 2,
            shape: { type: 'Basic', shape: 'Rectangle', cornerRadius: o.zone ? 8 : 4 },
            style: { fill: c.fill, strokeColor: c.stroke, strokeWidth: 1.5, strokeDashArray: o.zone ? '6 4' : '' },
            ports: (o.ports || []).map(p => ({ id: p.id, offset: { x: p.x, y: p.y }, visibility: PortVisibility.Hidden })),
            annotations: [{
                content: text,
                offset: o.zone ? { x: 0.5, y: 0 } : { x: 0.5, y: 0.5 },
                verticalAlignment: o.zone ? 'Top' : 'Center',
                margin: o.zone ? { top: 8 } : {},
                style: { fontSize: o.fontSize || 12, bold: !!(o.bold || o.zone), color: '#605e5c' }
            }],
            constraints: LOCKED_NODE
        });
    }

    private flow(id: string, source: string, sourcePort: string, target: string, targetPort: string, text: string): ConnectorModel {
        return {
            id, sourceID: source, sourcePortID: sourcePort, targetID: target, targetPortID: targetPort,
            type: 'Orthogonal', cornerRadius: 8,
            style: { strokeColor: '#0f6cbd', strokeWidth: 2, strokeDashArray: '6 4' },
            targetDecorator: { shape: 'Arrow', style: { fill: '#0f6cbd', strokeColor: '#0f6cbd' } },
            annotations: [{ content: text, offset: 0.75, style: { fontSize: 11, color: '#0f6cbd', fill: 'white' } }],
            constraints: LOCKED_CONNECTOR
        };
    }
}
