import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log('✅ VoicePilot Extension Activated');
    console.log('VoicePilot extension activating...');

	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('voice-pilot.helloWorld', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from Voice-pilot!');
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
