// The canvas interface of the game, written by stdlib/ui/javascript_classes.rl.
import {
  Node, Label, EnumLabel, Caption, Unseen, Cell, Ring, Picture, PictureOf, Button, FaceButton, LegalRow,
  Column, Row, Titled, Layers, Styled, When, OwnerOnly, Computed, Root, Grid, List, Scatter, Placed,
  Spots, Spot,
  as_text, as_number, items, call, callback, select, selected,
} from "./base.mjs";

// Game: Picture
class GamePicture extends Picture {
  static file = "board.png";
  static size = [900, 900];
}

// Game.table.path_used[i0]: PictureOf
class TablePathUsedPictureOf extends PictureOf {
  static file = "tokens/{}.png";
  static size = [64, 64];
}

// Game.table.path_used[i0]: Computed
class TablePathUsedComputed extends Computed {
  static function = "picture";
  static children = [
    ["picture", TablePathUsedPictureOf, ""],
  ];
}

// Game.table.path_used: Placed
class TablePathUsedPlaced extends Placed {
  static x = "seen_x";
  static y = "seen_y";
  static item = [TablePathUsedComputed, ""];
}

// Game.table.path_used: Computed
class TablePathUsedComputed2 extends Computed {
  static function = "seen_dots";
  static whole_game = true;
  static children = [
    ["placed", TablePathUsedPlaced, ""],
  ];
}

// Game.table.path_used: Placed
class TablePathUsedPlaced2 extends Placed {
  static x = "route_x";
  static y = "route_y";
  static item = [TablePathUsedComputed, ""];
}

// Game.table.path_used: Computed
class TablePathUsedComputed3 extends Computed {
  static function = "routes";
  static whole_game = true;
  static children = [
    ["placed", TablePathUsedPlaced2, ""],
  ];
}

// Game.table.path_used: Placed
class TablePathUsedPlaced3 extends Placed {
  static x = "mark_x";
  static y = "mark_y";
  static item = [TablePathUsedComputed, ""];
}

// Game.table.path_used: Computed
class TablePathUsedComputed4 extends Computed {
  static function = "marks";
  static whole_game = true;
  static children = [
    ["placed", TablePathUsedPlaced3, ""],
  ];
}

// Game.table.path_used: Placed
class TablePathUsedPlaced4 extends Placed {
  static x = "figure_x";
  static y = "figure_y";
  static item = [TablePathUsedComputed, ""];
}

// Game.table.path_used: Computed
class TablePathUsedComputed5 extends Computed {
  static function = "figures";
  static whole_game = true;
  static children = [
    ["placed", TablePathUsedPlaced4, ""],
  ];
}

// Game.table.secrets[i0]: Picture
class TableSecretsPicture extends Picture {
  static file = "tokens/62.png";
  static size = [64, 64];
}

// Game.table.secrets[i0]: OwnerOnly
class TableSecretsOwnerOnly extends OwnerOnly {
  static children = [
    ["picture", TableSecretsPicture, ""],
  ];
}

// Game.table.secrets: Placed
class TableSecretsPlaced extends Placed {
  static x = "goal_x";
  static y = "goal_y";
  static item = [TableSecretsOwnerOnly, ""];
}

// Game.table.secrets[i0]: Picture
class TableSecretsPicture2 extends Picture {
  static file = "novices/you/token.png";
  static size = [42, 42];
}

// Game.table.secrets[i0]: OwnerOnly
class TableSecretsOwnerOnly2 extends OwnerOnly {
  static children = [
    ["picture", TableSecretsPicture2, ""],
  ];
}

// Game.table.secrets: Placed
class TableSecretsPlaced2 extends Placed {
  static x = "own_x";
  static y = "own_y";
  static item = [TableSecretsOwnerOnly2, ""];
}

// GameNoviceStep: Ring
class GameNoviceStepRing extends Ring {
  static radius = 17;
  static width = 4;
  static color = "rgb(70, 230, 110)";
}

// a legal GameNoviceStep
class NoviceStepSpot extends Spot {
  static content = [GameNoviceStepRing, ""];

  position(state) {
    return [call(state, "novice_way_x", this.choices[0]), call(state, "novice_way_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const slot = this.choices[0];
      if (!(0 <= slot && slot < 4)) return null;
      const action = new state.rl.GameNoviceStep();
      action.slot.value = slot;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class NoviceStepActionSpots extends Spots {
  static values = [[0, 4]];
  static item = NoviceStepSpot;
}

// a legal GameGuardStep
class GuardStepSpot extends Spot {
  static content = [GameNoviceStepRing, ""];

  position(state) {
    return [call(state, "guard_way_x", this.choices[0]), call(state, "guard_way_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const slot = this.choices[0];
      if (!(0 <= slot && slot < 4)) return null;
      const action = new state.rl.GameGuardStep();
      action.slot.value = slot;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class GuardStepActionSpots extends Spots {
  static values = [[0, 4]];
  static item = GuardStepSpot;
}

// GamePointNoise: Ring
class GamePointNoiseRing extends Ring {
  static radius = 15;
  static width = 4;
  static color = "rgb(255, 70, 60)";
}

// a legal GamePointNoise
class PointNoiseSpot extends Spot {
  static content = [GamePointNoiseRing, ""];

  position(state) {
    return [call(state, "noise_x", this.choices[0]), call(state, "noise_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = this.choices[0];
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GamePointNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class PointNoiseActionSpots extends Spots {
  static values = [[0, 5]];
  static item = PointNoiseSpot;
}

// a legal GamePointHeardNoise
class PointHeardNoiseSpot extends Spot {
  static content = [GamePointNoiseRing, ""];

  position(state) {
    return [call(state, "noise_x", this.choices[0]), call(state, "noise_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = this.choices[0];
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GamePointHeardNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class PointHeardNoiseActionSpots extends Spots {
  static values = [[0, 5]];
  static item = PointHeardNoiseSpot;
}

// a legal GameFalseNoise
class FalseNoiseSpot extends Spot {
  static content = [GamePointNoiseRing, ""];

  position(state) {
    return [call(state, "noise_x", this.choices[0]), call(state, "noise_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = this.choices[0];
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GameFalseNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class FalseNoiseActionSpots extends Spots {
  static values = [[0, 5]];
  static item = FalseNoiseSpot;
}

// a legal GamePlanNoise
class PlanNoiseSpot extends Spot {
  static content = [GamePointNoiseRing, ""];

  position(state) {
    return [call(state, "plan_x", this.choices[0]), call(state, "plan_y", this.choices[0])];
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const plan = this.choices[0];
      if (!(0 <= plan && plan < 9)) return null;
      const action = new state.rl.GamePlanNoise();
      action.plan.value = plan;
      return action;
    }
    return null;
  }
}

// Game: ActionSpots
class PlanNoiseActionSpots extends Spots {
  static values = [[0, 9]];
  static item = PlanNoiseSpot;
}

// Game: Layers
class GameLayers extends Layers {
  static children = [
    ["picture", GamePicture, ""],
    ["table", TablePathUsedComputed2, "table.path_used"],
    ["table_2", TablePathUsedComputed3, "table.path_used"],
    ["table_3", TablePathUsedComputed4, "table.path_used"],
    ["table_4", TablePathUsedComputed5, "table.path_used"],
    ["table_5", TableSecretsPlaced, "table.secrets"],
    ["table_6", TableSecretsPlaced2, "table.secrets"],
    ["spots", NoviceStepActionSpots, ""],
    ["spots_8", GuardStepActionSpots, ""],
    ["spots_9", PointNoiseActionSpots, ""],
    ["spots_10", PointHeardNoiseActionSpots, ""],
    ["spots_11", FalseNoiseActionSpots, ""],
    ["spots_12", PlanNoiseActionSpots, ""],
  ];
}

// Game: Computed
class GameComputed extends Computed {
  static function = "headline";
  static children = [
    ["label", Label, ""],
  ];
}

// Game: Style
class GameStyle extends Styled {
  static style = { font_size: 30 };
  static children = [
    ["computed", GameComputed, ""],
  ];
}

// Game: Computed
class GameComputed2 extends Computed {
  static function = "advice";
  static children = [
    ["label", Label, ""],
  ];
}

// Game: Column
class GameColumn extends Column {
  static children = [
    ["styled", GameStyle, ""],
    ["computed", GameComputed2, ""],
  ];
}

// Game: PictureOf
class GamePictureOf extends PictureOf {
  static file = "dice/{}.png";
  static size = [40, 40];
}

// Game: Computed
class GameComputed3 extends Computed {
  static function = "die_value";
  static children = [
    ["picture", GamePictureOf, ""],
  ];
}

// Game: When
class GameWhen extends When {
  static function = "die_is_cast";
  static children = [
    ["computed", GameComputed3, ""],
  ];
}

// Game: Row
class GameRow extends Row {
  static children = [
    ["column", GameColumn, ""],
    ["when", GameWhen, ""],
  ];
}

// Game.table.path_used[i0]: PictureOf
class TablePathUsedPictureOf2 extends PictureOf {
  static file = "roster/{}.png";
  static size = [38, 38];
}

// Game.table.path_used[i0]: Computed
class TablePathUsedComputed6 extends Computed {
  static function = "line_picture";
  static children = [
    ["picture", TablePathUsedPictureOf2, ""],
  ];
}

// Game.table.path_used[i0]: Computed
class TablePathUsedComputed7 extends Computed {
  static function = "line_text";
  static children = [
    ["label", Label, ""],
  ];
}

// Game.table.path_used[i0]: Style
class TablePathUsedStyle extends Styled {
  static style = { font_size: 19 };
  static children = [
    ["computed", TablePathUsedComputed7, ""],
  ];
}

// Game.table.path_used[i0]: Computed
class TablePathUsedComputed8 extends Computed {
  static function = "line_detail";
  static children = [
    ["label", Label, ""],
  ];
}

// Game.table.path_used[i0]: Style
class TablePathUsedStyle2 extends Styled {
  static style = { font_size: 16 };
  static children = [
    ["computed", TablePathUsedComputed8, ""],
  ];
}

// Game.table.path_used[i0]: Column
class TablePathUsedColumn extends Column {
  static children = [
    ["styled", TablePathUsedStyle, ""],
    ["styled_1", TablePathUsedStyle2, ""],
  ];
}

// Game.table.path_used[i0]: Style
class TablePathUsedStyle3 extends Styled {
  static style = { gap: 0 };
  static children = [
    ["column", TablePathUsedColumn, ""],
  ];
}

// Game.table.path_used[i0]: Row
class TablePathUsedRow extends Row {
  static children = [
    ["computed", TablePathUsedComputed6, ""],
    ["styled", TablePathUsedStyle3, ""],
  ];
}

// Game.table.path_used: List
class TablePathUsedList extends List {
  static item = [TablePathUsedRow, ""];
}

// Game.table.path_used: Computed
class TablePathUsedComputed9 extends Computed {
  static function = "roster";
  static whole_game = true;
  static children = [
    ["list", TablePathUsedList, ""],
  ];
}

// Game: Style
class GameStyle2 extends Styled {
  static style = { gap: 3 };
  static children = [
    ["table", TablePathUsedComputed9, "table.path_used"],
  ];
}

// Game.table.secrets[i0].value.wish.value: PictureOf
class TableSecretsValueWishValuePictureOf extends PictureOf {
  static file = "wishes/{}.png";
  static size = [126, 198];
}

// Game.table.secrets[i0].value.blessing: PictureOf
class TableSecretsValueBlessingPictureOf extends PictureOf {
  static file = "blessings/{}.png";
  static size = [126, 198];
  static names = ["none", "reroll", "false_noise", "extra_dot", "noise_range"];
}

// Game.table.secrets[i0].value: Computed
class TableSecretsValueComputed extends Computed {
  static function = "quest";
  static children = [
    ["label", Label, ""],
  ];
}

// Game.table.secrets[i0].value: Computed
class TableSecretsValueComputed2 extends Computed {
  static function = "errand";
  static children = [
    ["label", Label, ""],
  ];
}

// Game.table.secrets[i0].value: Computed
class TableSecretsValueComputed3 extends Computed {
  static function = "whereabouts";
  static children = [
    ["label", Label, ""],
  ];
}

// Game.table.secrets[i0].value: Column
class TableSecretsValueColumn extends Column {
  static children = [
    ["computed", TableSecretsValueComputed, ""],
    ["computed_1", TableSecretsValueComputed2, ""],
    ["computed_2", TableSecretsValueComputed3, ""],
  ];
}

// Game.table.secrets[i0].value: Style
class TableSecretsValueStyle extends Styled {
  static style = { font_size: 18 };
  static children = [
    ["column", TableSecretsValueColumn, ""],
  ];
}

// Game.table.secrets[i0].value: Row
class TableSecretsValueRow extends Row {
  static children = [
    ["wish", TableSecretsValueWishValuePictureOf, "wish.value"],
    ["blessing", TableSecretsValueBlessingPictureOf, "blessing"],
    ["styled", TableSecretsValueStyle, ""],
  ];
}

// Game.table.secrets[i0]: OwnerOnly
class TableSecretsOwnerOnly3 extends OwnerOnly {
  static children = [
    ["value", TableSecretsValueRow, "value"],
  ];
}

// Game.table.secrets: List
class TableSecretsList extends List {
  static item = [TableSecretsOwnerOnly3, ""];
}

// Game.table.guard_blessings[i0].value: PictureOf
class TableGuardBlessingsValuePictureOf extends PictureOf {
  static file = "blessings/{}.png";
  static size = [84, 132];
  static names = ["none", "reroll", "false_noise", "extra_dot", "noise_range"];
}

// Game.table.guard_blessings[i0]: OwnerOnly
class TableGuardBlessingsOwnerOnly extends OwnerOnly {
  static children = [
    ["value", TableGuardBlessingsValuePictureOf, "value"],
  ];
}

// Game.table.guard_blessings: Grid
class TableGuardBlessingsGrid extends Grid {
  static columns = 2;
  static count = 2;
  static item = [TableGuardBlessingsOwnerOnly, ""];
}

// GameSeatNovices.novices: Computed
class NovicesComputed extends Computed {
  static function = "company";
  static children = [
    ["label", Label, ""],
  ];
}

// a button of GameSeatNovices
class SeatNovices1Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 1;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 1;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// a button of GameSeatNovices
class SeatNovices2Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 2;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 2;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// a button of GameSeatNovices
class SeatNovices3Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 3;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 3;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// a button of GameSeatNovices
class SeatNovices4Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 4;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 4;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// a button of GameSeatNovices
class SeatNovices5Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 5;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 5;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// a button of GameSeatNovices
class SeatNovices6Button extends FaceButton {
  static children = [["content", NovicesComputed, "novices"]];

  shown_action(state) {
    const action = new state.rl.GameSeatNovices();
    action.novices.value = 6;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const novices = 6;
      if (!(1 <= novices && novices < 7)) return null;
      const action = new state.rl.GameSeatNovices();
      action.novices.value = novices;
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons extends LegalRow {
  static children = [
    ["seat_novices_1", SeatNovices1Button, ""],
    ["seat_novices_2", SeatNovices2Button, ""],
    ["seat_novices_3", SeatNovices3Button, ""],
    ["seat_novices_4", SeatNovices4Button, ""],
    ["seat_novices_5", SeatNovices5Button, ""],
    ["seat_novices_6", SeatNovices6Button, ""],
  ];
}

// GameChooseGait.gait: PictureOf
class GaitPictureOf extends PictureOf {
  static file = "novices/you/{}.png";
  static size = [80, 126];
  static names = ["standing", "sneaking", "walking", "running"];
}

// a button of GameChooseGait
class ChooseGaitStandingButton extends FaceButton {
  static children = [["content", GaitPictureOf, "gait"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGait();
    action.gait.value = 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const gait = 0;
      if (!(0 <= gait && gait < 4)) return null;
      const action = new state.rl.GameChooseGait();
      action.gait.value = gait;
      return action;
    }
    return null;
  }
}

// a button of GameChooseGait
class ChooseGaitSneakingButton extends FaceButton {
  static children = [["content", GaitPictureOf, "gait"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGait();
    action.gait.value = 1;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const gait = 1;
      if (!(0 <= gait && gait < 4)) return null;
      const action = new state.rl.GameChooseGait();
      action.gait.value = gait;
      return action;
    }
    return null;
  }
}

// a button of GameChooseGait
class ChooseGaitWalkingButton extends FaceButton {
  static children = [["content", GaitPictureOf, "gait"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGait();
    action.gait.value = 2;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const gait = 2;
      if (!(0 <= gait && gait < 4)) return null;
      const action = new state.rl.GameChooseGait();
      action.gait.value = gait;
      return action;
    }
    return null;
  }
}

// a button of GameChooseGait
class ChooseGaitRunningButton extends FaceButton {
  static children = [["content", GaitPictureOf, "gait"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGait();
    action.gait.value = 3;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const gait = 3;
      if (!(0 <= gait && gait < 4)) return null;
      const action = new state.rl.GameChooseGait();
      action.gait.value = gait;
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons2 extends LegalRow {
  static children = [
    ["choose_gait_standing", ChooseGaitStandingButton, ""],
    ["choose_gait_sneaking", ChooseGaitSneakingButton, ""],
    ["choose_gait_walking", ChooseGaitWalkingButton, ""],
    ["choose_gait_running", ChooseGaitRunningButton, ""],
  ];
}

// GameFirstPath.card.value: PictureOf
class CardValuePictureOf extends PictureOf {
  static file = "paths/{}.png";
  static size = [76, 120];
}

// a button of GameFirstPath
class FirstPath0Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 0;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath1Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 1;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 1;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath2Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 2;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 2;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath3Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 3;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 3;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath4Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 4;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 4;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath5Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 5;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 5;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath6Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 6;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 6;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath7Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 7;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 7;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath8Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 8;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 8;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath9Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 9;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 9;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath10Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 10;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 10;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath11Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 11;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 11;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath12Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 12;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 12;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath13Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 13;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 13;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameFirstPath
class FirstPath14Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameFirstPath();
    action.card.value = 14;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 14;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameFirstPath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath0Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 0;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath1Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 1;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 1;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath2Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 2;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 2;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath3Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 3;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 3;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath4Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 4;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 4;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath5Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 5;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 5;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath6Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 6;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 6;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath7Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 7;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 7;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath8Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 8;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 8;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath9Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 9;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 9;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath10Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 10;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 10;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath11Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 11;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 11;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath12Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 12;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 12;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath13Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 13;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 13;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// a button of GameChoosePath
class ChoosePath14Button extends FaceButton {
  static children = [["content", CardValuePictureOf, "card.value"]];

  shown_action(state) {
    const action = new state.rl.GameChoosePath();
    action.card.value = 14;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const card = 14;
      if (!(0 <= card && card < 15)) return null;
      const action = new state.rl.GameChoosePath();
      action.card.value = card;
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons3 extends LegalRow {
  static children = [
    ["first_path_0", FirstPath0Button, ""],
    ["first_path_1", FirstPath1Button, ""],
    ["first_path_2", FirstPath2Button, ""],
    ["first_path_3", FirstPath3Button, ""],
    ["first_path_4", FirstPath4Button, ""],
    ["first_path_5", FirstPath5Button, ""],
    ["first_path_6", FirstPath6Button, ""],
    ["first_path_7", FirstPath7Button, ""],
    ["first_path_8", FirstPath8Button, ""],
    ["first_path_9", FirstPath9Button, ""],
    ["first_path_10", FirstPath10Button, ""],
    ["first_path_11", FirstPath11Button, ""],
    ["first_path_12", FirstPath12Button, ""],
    ["first_path_13", FirstPath13Button, ""],
    ["first_path_14", FirstPath14Button, ""],
    ["choose_path_0", ChoosePath0Button, ""],
    ["choose_path_1", ChoosePath1Button, ""],
    ["choose_path_2", ChoosePath2Button, ""],
    ["choose_path_3", ChoosePath3Button, ""],
    ["choose_path_4", ChoosePath4Button, ""],
    ["choose_path_5", ChoosePath5Button, ""],
    ["choose_path_6", ChoosePath6Button, ""],
    ["choose_path_7", ChoosePath7Button, ""],
    ["choose_path_8", ChoosePath8Button, ""],
    ["choose_path_9", ChoosePath9Button, ""],
    ["choose_path_10", ChoosePath10Button, ""],
    ["choose_path_11", ChoosePath11Button, ""],
    ["choose_path_12", ChoosePath12Button, ""],
    ["choose_path_13", ChoosePath13Button, ""],
    ["choose_path_14", ChoosePath14Button, ""],
  ];
}

// GameChooseGuard.guard: Computed
class GuardComputed extends Computed {
  static function = "called_guard";
  static children = [
    ["label", Label, ""],
  ];
}

// a button of GameChooseGuard
class ChooseGuard0Button extends FaceButton {
  static children = [["content", GuardComputed, "guard"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGuard();
    action.guard.value = 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const guard = 0;
      if (!(0 <= guard && guard < 2)) return null;
      const action = new state.rl.GameChooseGuard();
      action.guard.value = guard;
      return action;
    }
    return null;
  }
}

// a button of GameChooseGuard
class ChooseGuard1Button extends FaceButton {
  static children = [["content", GuardComputed, "guard"]];

  shown_action(state) {
    const action = new state.rl.GameChooseGuard();
    action.guard.value = 1;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const guard = 1;
      if (!(0 <= guard && guard < 2)) return null;
      const action = new state.rl.GameChooseGuard();
      action.guard.value = guard;
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons4 extends LegalRow {
  static children = [
    ["choose_guard_0", ChooseGuard0Button, ""],
    ["choose_guard_1", ChooseGuard1Button, ""],
  ];
}

// GameHush.bless: Computed
class BlessComputed extends Computed {
  static function = "bless_or_not";
  static children = [
    ["label", Label, ""],
  ];
}

// a button of GameHush
class HushNoButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GameHush();
    action.bless = 0 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 0;
      const action = new state.rl.GameHush();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// a button of GameHush
class HushYesButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GameHush();
    action.bless = 1 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 1;
      const action = new state.rl.GameHush();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// a button of GameHoldBreath
class HoldBreathNoButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GameHoldBreath();
    action.bless = 0 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 0;
      const action = new state.rl.GameHoldBreath();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// a button of GameHoldBreath
class HoldBreathYesButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GameHoldBreath();
    action.bless = 1 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 1;
      const action = new state.rl.GameHoldBreath();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// a button of GamePrickEars
class PrickEarsNoButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GamePrickEars();
    action.bless = 0 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 0;
      const action = new state.rl.GamePrickEars();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// a button of GamePrickEars
class PrickEarsYesButton extends FaceButton {
  static children = [["content", BlessComputed, "bless"]];

  shown_action(state) {
    const action = new state.rl.GamePrickEars();
    action.bless = 1 !== 0;
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const bless = 1;
      const action = new state.rl.GamePrickEars();
      action.bless = bless !== 0;
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons5 extends LegalRow {
  static children = [
    ["hush_no", HushNoButton, ""],
    ["hush_yes", HushYesButton, ""],
    ["hold_breath_no", HoldBreathNoButton, ""],
    ["hold_breath_yes", HoldBreathYesButton, ""],
    ["prick_ears_no", PrickEarsNoButton, ""],
    ["prick_ears_yes", PrickEarsYesButton, ""],
  ];
}

// GameNoviceStop: Caption
class StopHereCaption extends Caption {
  static title = "Stop here";
}

// a button of GameNoviceStop
class NoviceStopButton extends FaceButton {
  static children = [["content", StopHereCaption, ""]];

  shown_action(state) {
    const action = new state.rl.GameNoviceStop();
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const action = new state.rl.GameNoviceStop();
      return action;
    }
    return null;
  }
}

// GameAddDot: Caption
class BlessingOneDotMoreCaption extends Caption {
  static title = "Blessing: one dot more";
}

// a button of GameAddDot
class AddDotButton extends FaceButton {
  static children = [["content", BlessingOneDotMoreCaption, ""]];

  shown_action(state) {
    const action = new state.rl.GameAddDot();
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const action = new state.rl.GameAddDot();
      return action;
    }
    return null;
  }
}

// a button of GameGuardStop
class GuardStopButton extends FaceButton {
  static children = [["content", StopHereCaption, ""]];

  shown_action(state) {
    const action = new state.rl.GameGuardStop();
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const action = new state.rl.GameGuardStop();
      return action;
    }
    return null;
  }
}

// a button of GameGuardBless
class GuardBlessButton extends FaceButton {
  static children = [["content", BlessingOneDotMoreCaption, ""]];

  shown_action(state) {
    const action = new state.rl.GameGuardBless();
    return action;
  }

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const action = new state.rl.GameGuardBless();
      return action;
    }
    return null;
  }
}

// Game: LegalButtons
class GameLegalButtons6 extends LegalRow {
  static children = [
    ["novice_stop", NoviceStopButton, ""],
    ["add_dot", AddDotButton, ""],
    ["guard_stop", GuardStopButton, ""],
    ["guard_bless", GuardBlessButton, ""],
  ];
}

// Game: Button
class KeepTheFalseNoiseButton extends Button {
  static title = "Keep the false noise";

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const plan = 0;
      if (!(0 <= plan && plan < 9)) return null;
      const action = new state.rl.GamePlanNoise();
      action.plan.value = plan;
      return action;
    }
    return null;
  }
}

// Game: When
class GameWhen2 extends When {
  static function = "may_skip_plan";
  static children = [
    ["keep_the_false_noise", KeepTheFalseNoiseButton, ""],
  ];
}

// Game: Button
class KeepTheFalseNoiseButton2 extends Button {
  static title = "Keep the false noise";

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = 0;
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GameFalseNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: When
class GameWhen3 extends When {
  static function = "may_skip_false_noise";
  static children = [
    ["keep_the_false_noise", KeepTheFalseNoiseButton2, ""],
  ];
}

// Game: Button
class NoiseOnEveryWayButton extends Button {
  static title = "Noise on every way";

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = 0;
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GamePointNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: When
class GameWhen4 extends When {
  static function = "may_point_all";
  static children = [
    ["noise_on_every_way", NoiseOnEveryWayButton, ""],
  ];
}

// Game: Button
class NoiseOnEveryWayButton2 extends Button {
  static title = "Noise on every way";

  static buttons = [1];

  action(state, button) {
    if (button === 1) {
      const way = 0;
      if (!(0 <= way && way < 5)) return null;
      const action = new state.rl.GamePointHeardNoise();
      action.way.value = way;
      return action;
    }
    return null;
  }
}

// Game: When
class GameWhen5 extends When {
  static function = "may_point_all_heard";
  static children = [
    ["noise_on_every_way", NoiseOnEveryWayButton2, ""],
  ];
}

// Game: Column
class GameColumn2 extends Column {
  static children = [
    ["row", GameRow, ""],
    ["styled", GameStyle2, ""],
    ["table", TableSecretsList, "table.secrets"],
    ["table_3", TableGuardBlessingsGrid, "table.guard_blessings"],
    ["actions", GameLegalButtons, ""],
    ["actions_5", GameLegalButtons2, ""],
    ["actions_6", GameLegalButtons3, ""],
    ["actions_7", GameLegalButtons4, ""],
    ["actions_8", GameLegalButtons5, ""],
    ["actions_9", GameLegalButtons6, ""],
    ["when", GameWhen2, ""],
    ["when_11", GameWhen3, ""],
    ["when_12", GameWhen4, ""],
    ["when_13", GameWhen5, ""],
  ];
}

// Game: Row
class GameRow2 extends Row {
  static children = [
    ["layers", GameLayers, ""],
    ["column", GameColumn2, ""],
  ];
}

// the whole game
export class Scene extends Root {
  static child = [GameRow2, ""];
}

export const build = Scene;
