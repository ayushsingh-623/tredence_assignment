# HR Workflow Designer

A visual drag-and-drop workflow designer built with React and React Flow for creating HR processes like employee onboarding, leave approval, and document verification.

## 🚀 Features

- **Visual Canvas**: Interactive React Flow canvas for building workflows
- **5 Custom Node Types**:
  - Start Node - Workflow entry point
  - Task Node - Manual tasks with assignees and due dates
  - Approval Node - Approval processes with configurable thresholds
  - Automated Step Node - Integration with external systems
  - End Node - Workflow completion
- **Dynamic Forms**: Configurable node properties with validation
- **Mock API**: MSW-powered backend simulation
- **Workflow Testing**: Real-time validation and execution simulation
- **Drag & Drop**: Intuitive node placement and connection

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Workflow Engine**: React Flow (@xyflow/react)
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Mock API**: MSW (Mock Service Worker)
- **Styling**: CSS Modules

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hr-workflow-designer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Architecture

### Project Structure
```
src/
├── components/
│   ├── NodeTypes/          # Custom node components
│   │   ├── StartNode.jsx
│   │   ├── TaskNode.jsx
│   │   ├── ApprovalNode.jsx
│   │   ├── AutomatedStepNode.jsx
│   │   └── EndNode.jsx
│   ├── Forms/              # Node configuration forms
│   │   ├── StartNodeForm.jsx
│   │   ├── TaskNodeForm.jsx
│   │   ├── ApprovalNodeForm.jsx
│   │   ├── AutomatedStepNodeForm.jsx
│   │   └── EndNodeForm.jsx
│   ├── Sidebar/            # Node palette
│   │   └── Sidebar.jsx
│   └── SimulationPanel/    # Workflow testing
│       └── SimulationPanel.jsx
├── mocks/                  # Mock API handlers
│   ├── handlers.js
│   └── browser.js
├── App.jsx                 # Main application
├── App.css                 # Application styles
├── main.jsx                # Entry point
└── index.css               # Global styles
```

### Key Components

#### Node Types
Each node type extends React Flow's base node with custom styling and data handling:

- **Handles**: Connection points for edges
- **Icons**: Visual indicators using Lucide React
- **Data Display**: Dynamic content based on node configuration

#### Forms
React Hook Form-powered forms with:
- **Validation**: Required field checking
- **Dynamic Fields**: Key-value pairs for metadata
- **Type Safety**: Controlled inputs with proper typing

#### Mock API
MSW handlers for:
- `GET /automations` - Available automation actions
- `POST /simulate` - Workflow execution simulation

## 🎯 Usage

### Building Workflows

1. **Add Nodes**: Drag node types from the sidebar to the canvas
2. **Connect Nodes**: Click and drag from node handles to create edges
3. **Configure Nodes**: Click any node to open its configuration form
4. **Test Workflow**: Use the simulation panel to validate and run

### Node Configuration

#### Start Node
- **Title**: Workflow name
- **Metadata**: Optional key-value pairs

#### Task Node
- **Title**: Task description (required)
- **Description**: Detailed instructions
- **Assignee**: Person responsible
- **Due Date**: Completion deadline
- **Custom Fields**: Additional metadata

#### Approval Node
- **Title**: Approval process name
- **Approver Role**: Manager, HRBP, Director, etc.
- **Auto-approve Threshold**: Minimum approvals needed

#### Automated Step Node
- **Title**: Automation name
- **Action**: Selected from available automations
- **Parameters**: Dynamic fields based on selected action

#### End Node
- **End Message**: Completion notification
- **Summary Flag**: Include workflow summary

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Node Types

1. Create node component in `src/components/NodeTypes/`
2. Add form component in `src/components/Forms/`
3. Register node type in `App.jsx`
4. Add to sidebar in `Sidebar.jsx`

### Extending Mock API

Add new handlers in `src/mocks/handlers.js`:

```javascript
// Example: Add user management endpoints
http.get('/users', () => {
  return HttpResponse.json(mockUsers);
}),
```

## 🧪 Testing

The application includes workflow validation that checks for:
- Exactly one start node
- At least one end node
- No isolated nodes
- Proper connectivity

Simulation provides execution logs showing:
- Node execution order
- Success/error status
- Timestamp information

## 🎨 Styling

The application uses a clean, professional design with:
- **Color-coded nodes**: Different border colors for each type
- **Responsive layout**: Sidebar, canvas, and panel layout
- **Modal forms**: Overlay forms for node configuration
- **Consistent spacing**: 8px grid system

## 🚀 Deployment

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 📋 Requirements Fulfillment

✅ **React + React Flow Knowledge**: Advanced usage with custom nodes, edges, and controls
✅ **Modular Architecture**: Clean separation of concerns with reusable components
✅ **Configurable Nodes**: Dynamic forms with validation and custom fields
✅ **Mock API Integration**: MSW-powered backend simulation with proper async patterns
✅ **Workflow Testing**: Graph traversal, state management, and validation logic

## 🔮 Future Enhancements

- **Export/Import**: JSON workflow serialization
- **Node Templates**: Pre-configured node combinations
- **Undo/Redo**: Action history management
- **Visual Validation**: Real-time error indicators
- **Auto-layout**: Automatic node positioning
- **Node Versioning**: Change tracking and rollback

## 📄 License

This project is licensed under the MIT License.
