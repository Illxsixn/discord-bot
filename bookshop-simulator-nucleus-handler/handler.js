// Experimental Nucleus Co-op handler for the legitimate Steam release.
// Game: Bookshop Simulator (Blep Games), Steam App ID 3467040.

Game.ExecutableContext = ["Bookshop Simulator_Data"];
Game.FileSymlinkExclusions = ["steam_api64.dll", "steam_appid.txt"];

Game.HandlerInterval = 100;
Game.SymlinkExe = false;
Game.SymlinkGame = true;
Game.SymlinkFolders = false;
Game.ExecutableName = "Bookshop Simulator.exe";
Game.SteamID = "3467040";
Game.CreateSteamAppIdByExe = true;
Game.GUID = "BookshopSimulator";
Game.GameName = "Bookshop Simulator";
Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 4;

Game.HideTaskbar = true;
Game.ResetWindows = true;
Game.RefreshWindowAfterStart = true;
Game.SetWindowHookStart = true;
Game.Hook.ForceFocus = false;
Game.Hook.ForceFocusWindowName = "Bookshop Simulator";
Game.HasDynamicWindowTitle = true;

Game.Hook.DInputEnabled = false;
Game.Hook.DInputForceDisable = false;
Game.Hook.XInputEnabled = false;
Game.Hook.XInputReroute = false;
Game.Hook.CustomDllEnabled = false;
Game.XInputPlusDll = [];
Game.SupportsKeyboard = false;
Game.SupportsMultipleKeyboardsAndMice = false;

// Bookshop Simulator's co-op uses Steamworks. Nucleus supplies a separate
// emulated Steam identity for every local instance.
Game.NeedsSteamEmulation = false;
Game.UseGoldberg = true;
Game.GoldbergExperimental = true;
Game.GoldbergLobbyConnect = true;
Game.GoldbergNoLocalSave = false;
Game.GoldbergNeedSteamInterface = false;
Game.GoldbergWriteSteamIDAndAccount = true;

// Isolate Unity's LocalLow data so both players do not write to one profile.
Game.UseNucleusEnvironment = true;
Game.UserProfileConfigPath =
  "AppData\\LocalLow\\Blep Games\\Bookshop Simulator";
Game.UserProfileConfigPathNoCopy = true;

Game.PromptBetweenInstances = true;
Game.PauseBetweenProcessGrab = 5;
Game.PauseBetweenStarts = 10;

Game.Description =
  "EXPERIMENTAL: Steam version 1.0+, gamepads only. Start the clean Steam game once before using this handler. In the first instance create/host a co-op game and wait in its lobby, then accept the Nucleus prompt to launch the next instance. Goldberg Lobby Connect should connect the later instance automatically. If both windows react to one controller, disable Steam Input for the game. Each instance uses an isolated Nucleus profile; back up saves before testing. Unlock input before using CTRL+Q to close Nucleus and all instances.";

// Disable the legacy input hooks; Proto Input handles controller isolation.
Game.HookSetCursorPos = false;
Game.HookGetCursorPos = false;
Game.HookGetKeyState = false;
Game.HookGetAsyncKeyState = false;
Game.HookGetKeyboardState = false;
Game.HookFilterRawInput = false;
Game.HookFilterMouseMessages = false;
Game.HookUseLegacyInput = false;
Game.HookDontUpdateLegacyInMouseMsg = false;
Game.HookMouseVisibility = false;
Game.SendNormalMouseInput = false;
Game.SendNormalKeyboardInput = false;
Game.SendScrollWheel = false;
Game.ForwardRawKeyboardInput = false;
Game.ForwardRawMouseInput = false;
Game.HookReRegisterRawInput = false;
Game.HookReRegisterRawInputMouse = false;
Game.HookReRegisterRawInputKeyboard = false;
Game.DrawFakeMouseCursor = false;

// Runtime injection is less invasive than startup injection and is normally
// sufficient for Unity XInput polling.
Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;

Game.LockInputAtStart = false;
Game.LockInputSuspendsExplorer = true;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = false;
Game.LockInputToggleKey = 0x23;

Game.ProtoInput.RegisterRawInputHook = false;
Game.ProtoInput.GetRawInputDataHook = false;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = false;
Game.ProtoInput.SetCursorPosHook = false;
Game.ProtoInput.GetKeyStateHook = false;
Game.ProtoInput.GetAsyncKeyStateHook = false;
Game.ProtoInput.GetKeyboardStateHook = false;
Game.ProtoInput.CursorVisibilityHook = false;
Game.ProtoInput.ClipCursorHook = false;
Game.ProtoInput.FocusHooks = true;
Game.ProtoInput.DrawFakeCursor = false;

Game.ProtoInput.RawInputFilter = false;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MouseActivateFilter = false;
Game.ProtoInput.WindowActivateFilter = false;
Game.ProtoInput.WindowActvateAppFilter = false;
Game.ProtoInput.MouseWheelFilter = false;
Game.ProtoInput.MouseButtonFilter = false;
Game.ProtoInput.KeyboardButtonFilter = false;

Game.ProtoInput.SendMouseWheelMessages = false;
Game.ProtoInput.SendMouseButtonMessages = false;
Game.ProtoInput.SendMouseMovementMessages = false;
Game.ProtoInput.SendKeyboardButtonMessages = false;
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseOpenXinput = true;
Game.ProtoInput.UseDinputRedirection = false;
Game.ProtoInput.DinputDeviceHook = false;
Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;
Game.ProtoInput.MultipleProtoControllers = false;

Game.ProtoInput.EnableFocusMessageLoop = true;
Game.ProtoInput.FocusLoopIntervalMilliseconds = 5;
Game.ProtoInput.FocusLoop_WM_ACTIVATE = true;
Game.ProtoInput.FocusLoop_WM_ACTIVATEAPP = false;
Game.ProtoInput.FocusLoop_WM_NCACTIVATE = false;
Game.ProtoInput.FocusLoop_WM_SETFOCUS = true;
Game.ProtoInput.FocusLoop_WM_MOUSEACTIVATE = true;
Game.ProtoInput.BlockedMessages = [0x0008];

Game.Play = function () {
  Context.StartArguments =
    " -screen-fullscreen 0 -popupwindow" +
    " -screen-width " +
    Context.Width +
    " -screen-height " +
    Context.Height;
};
