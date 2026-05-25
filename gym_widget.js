// RWTH Gym Tracker Widget for Scriptable

// URL for the gym capacity (returns plain text number)
const API_URL = "https://data-science-club.de/charts/current_capacity.txt";

// Main logic
// Determine if running in widget or app
if (config.runsInWidget) {
    // Create and set the widget
    //await needed for async function
    let widget = await createWidget();
    Script.setWidget(widget);
} else {
    let widget = await createWidget();
    widget.presentMedium();
}

// Finalize the script
//İts important to call Script.complete() to let Scriptable know the script is done
//Otherwise our script will continue to run in the background
// and waste battery
Script.complete();

// Function to create the widget
//async function because of await inside
// INFO: await can only be used, when the function is async

async function createWidget() {

    // Create widget
    // INFO: ListWidget is the base class for all widgets
    // we create a new instance of it
    // Its like creating a blank canvas
    let widget = new ListWidget();

    // Fetch number of people from API
    let numberOfPeople = "N/A";

    // INFO: Try-catch to handle potential errors during fetch
    try {
        // Create a new Request object with the API URL
        let req = new Request(API_URL);

        // Await the response as a string
        let responseText = await req.loadString();
        // Trim whitespace and assign to numberOfPeople
        numberOfPeople = responseText.trim();
    } catch (e) {
        console.error(e);
        numberOfPeople = "Err";
    }

    // Set Background Color (RWTH Blue Gradient)
    // INFO: LinearGradient creates a gradient background
    let gradient = new LinearGradient();
    gradient.colors = [new Color("#00549F"), new Color("#407FB7")];
    //This sets the location of the colors in the gradient
    gradient.locations = [0.0, 1.0];
    // Apply the gradient to the widget background
    widget.backgroundGradient = gradient;



    // Add "RWTH Gym" Label
    //Its a special stack for titles
    let titleStack = widget.addStack();
    let titleElement = titleStack.addText("RWTH Gym");
    titleElement.textColor = Color.white();

    //This makes the text a bit transparent
    titleElement.textOpacity = 0.8;
    titleElement.font = Font.mediumSystemFont(14);


    // Add some space between title and number
    widget.addSpacer(8);

    // Add Occupancy Number
    let numberStack = widget.addStack();
    let numberElement = numberStack.addText(numberOfPeople);
    numberElement.textColor = Color.white();
    numberElement.font = Font.boldSystemFont(36);

    // Add "People" Label
    let labelStack = widget.addStack();
    let labelElement = labelStack.addText("People");
    labelElement.textColor = Color.white();
    labelElement.textOpacity = 0.8;
    labelElement.font = Font.systemFont(12);

    // Layout adjustments
    titleStack.layoutHorizontally();
    numberStack.layoutHorizontally();

    return widget;
}
