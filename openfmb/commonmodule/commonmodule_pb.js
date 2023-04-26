// source: commonmodule/commonmodule.proto
/**
 * @fileoverview
 * @enhanceable
 * @suppress {missingRequire} reports error on implicit type usages.
 * @suppress {messageConventions} JS Compiler reports an error if a variable or
 *     field starts with 'MSG_' and isn't a translatable message.
 * @public
 */
// GENERATED CODE -- DO NOT EDIT!
/* eslint-disable */
// @ts-nocheck

var jspb = require('google-protobuf');
var goog = jspb;
var global = Function('return this')();

var uml_pb = require('../uml_pb.js');
goog.object.extend(proto, uml_pb);
var google_protobuf_wrappers_pb = require('google-protobuf/google/protobuf/wrappers_pb.js');
goog.object.extend(proto, google_protobuf_wrappers_pb);
goog.exportSymbol('proto.commonmodule.ACD', null, global);
goog.exportSymbol('proto.commonmodule.ACDCTerminal', null, global);
goog.exportSymbol('proto.commonmodule.ASG', null, global);
goog.exportSymbol('proto.commonmodule.ActivePower', null, global);
goog.exportSymbol('proto.commonmodule.AnalogEventAndStatusGGIO', null, global);
goog.exportSymbol('proto.commonmodule.ApplicationSystem', null, global);
goog.exportSymbol('proto.commonmodule.BCR', null, global);
goog.exportSymbol('proto.commonmodule.BehaviourModeKind', null, global);
goog.exportSymbol('proto.commonmodule.BooleanEventAndStatusGGIO', null, global);
goog.exportSymbol('proto.commonmodule.CMV', null, global);
goog.exportSymbol('proto.commonmodule.CalcMethodKind', null, global);
goog.exportSymbol('proto.commonmodule.CheckConditions', null, global);
goog.exportSymbol('proto.commonmodule.ConductingEquipment', null, global);
goog.exportSymbol('proto.commonmodule.ConductingEquipmentTerminalReading', null, global);
goog.exportSymbol('proto.commonmodule.ControlAPC', null, global);
goog.exportSymbol('proto.commonmodule.ControlDPC', null, global);
goog.exportSymbol('proto.commonmodule.ControlFSCC', null, global);
goog.exportSymbol('proto.commonmodule.ControlINC', null, global);
goog.exportSymbol('proto.commonmodule.ControlING', null, global);
goog.exportSymbol('proto.commonmodule.ControlISC', null, global);
goog.exportSymbol('proto.commonmodule.ControlMessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.ControlModeKind', null, global);
goog.exportSymbol('proto.commonmodule.ControlSPC', null, global);
goog.exportSymbol('proto.commonmodule.ControlScheduleFSCH', null, global);
goog.exportSymbol('proto.commonmodule.ControlTimestamp', null, global);
goog.exportSymbol('proto.commonmodule.ControlValue', null, global);
goog.exportSymbol('proto.commonmodule.DEL', null, global);
goog.exportSymbol('proto.commonmodule.DERGeneratorStateKind', null, global);
goog.exportSymbol('proto.commonmodule.DateTimeInterval', null, global);
goog.exportSymbol('proto.commonmodule.DbPosKind', null, global);
goog.exportSymbol('proto.commonmodule.DetailQual', null, global);
goog.exportSymbol('proto.commonmodule.DirectionModeKind', null, global);
goog.exportSymbol('proto.commonmodule.DiscreteControlXCBR', null, global);
goog.exportSymbol('proto.commonmodule.DynamicTestKind', null, global);
goog.exportSymbol('proto.commonmodule.ENG_CalcMethodKind', null, global);
goog.exportSymbol('proto.commonmodule.ENG_GridConnectModeKind', null, global);
goog.exportSymbol('proto.commonmodule.ENG_PFSignKind', null, global);
goog.exportSymbol('proto.commonmodule.ENG_ScheduleParameter', null, global);
goog.exportSymbol('proto.commonmodule.ENS_BehaviourModeKind', null, global);
goog.exportSymbol('proto.commonmodule.ENS_DERGeneratorStateKind', null, global);
goog.exportSymbol('proto.commonmodule.ENS_DynamicTestKind', null, global);
goog.exportSymbol('proto.commonmodule.ENS_GridConnectModeKind', null, global);
goog.exportSymbol('proto.commonmodule.ENS_HealthKind', null, global);
goog.exportSymbol('proto.commonmodule.ENS_SwitchingCapabilityKind', null, global);
goog.exportSymbol('proto.commonmodule.ESS', null, global);
goog.exportSymbol('proto.commonmodule.EnergyConsumer', null, global);
goog.exportSymbol('proto.commonmodule.EventMessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.EventValue', null, global);
goog.exportSymbol('proto.commonmodule.FaultDirectionKind', null, global);
goog.exportSymbol('proto.commonmodule.ForecastIED', null, global);
goog.exportSymbol('proto.commonmodule.ForecastValue', null, global);
goog.exportSymbol('proto.commonmodule.ForecastValueSource', null, global);
goog.exportSymbol('proto.commonmodule.GridConnectModeKind', null, global);
goog.exportSymbol('proto.commonmodule.HealthKind', null, global);
goog.exportSymbol('proto.commonmodule.IdentifiedObject', null, global);
goog.exportSymbol('proto.commonmodule.IntegerEventAndStatusGGIO', null, global);
goog.exportSymbol('proto.commonmodule.LogicalNode', null, global);
goog.exportSymbol('proto.commonmodule.LogicalNodeForControl', null, global);
goog.exportSymbol('proto.commonmodule.LogicalNodeForEventAndStatus', null, global);
goog.exportSymbol('proto.commonmodule.MV', null, global);
goog.exportSymbol('proto.commonmodule.MeasurementValue', null, global);
goog.exportSymbol('proto.commonmodule.MessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.Meter', null, global);
goog.exportSymbol('proto.commonmodule.NamedObject', null, global);
goog.exportSymbol('proto.commonmodule.OptimizationMessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.Optional_BehaviourModeKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_CalcMethodKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_ControlModeKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_DERGeneratorStateKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_DbPosKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_DirectionModeKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_DynamicTestKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_FaultDirectionKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_GridConnectModeKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_HealthKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_PFSignKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_PhaseCodeKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_PhaseFaultDirectionKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_ReactivePowerControlKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_RealPowerControlKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_RecloseActionKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_ScheduleParameterKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_SourceKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_StateKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_SwitchingCapabilityKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_TimeAccuracyKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_UnitMultiplierKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_UnitSymbolKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_ValidityKind', null, global);
goog.exportSymbol('proto.commonmodule.Optional_VoltLimitModeKind', null, global);
goog.exportSymbol('proto.commonmodule.PFSignKind', null, global);
goog.exportSymbol('proto.commonmodule.PMG', null, global);
goog.exportSymbol('proto.commonmodule.PhaseAPC', null, global);
goog.exportSymbol('proto.commonmodule.PhaseCodeKind', null, global);
goog.exportSymbol('proto.commonmodule.PhaseDPC', null, global);
goog.exportSymbol('proto.commonmodule.PhaseDPS', null, global);
goog.exportSymbol('proto.commonmodule.PhaseFaultDirectionKind', null, global);
goog.exportSymbol('proto.commonmodule.PhaseINS', null, global);
goog.exportSymbol('proto.commonmodule.PhaseISC', null, global);
goog.exportSymbol('proto.commonmodule.PhaseMMTN', null, global);
goog.exportSymbol('proto.commonmodule.PhaseRecloseAction', null, global);
goog.exportSymbol('proto.commonmodule.PhaseSPC', null, global);
goog.exportSymbol('proto.commonmodule.PhaseSPS', null, global);
goog.exportSymbol('proto.commonmodule.Quality', null, global);
goog.exportSymbol('proto.commonmodule.RampRate', null, global);
goog.exportSymbol('proto.commonmodule.ReactivePowerControlKind', null, global);
goog.exportSymbol('proto.commonmodule.ReadingMMTN', null, global);
goog.exportSymbol('proto.commonmodule.ReadingMMTR', null, global);
goog.exportSymbol('proto.commonmodule.ReadingMMXU', null, global);
goog.exportSymbol('proto.commonmodule.ReadingMessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.RealPowerControlKind', null, global);
goog.exportSymbol('proto.commonmodule.RecloseActionKind', null, global);
goog.exportSymbol('proto.commonmodule.ScheduleCSG', null, global);
goog.exportSymbol('proto.commonmodule.ScheduleParameterKind', null, global);
goog.exportSymbol('proto.commonmodule.SchedulePoint', null, global);
goog.exportSymbol('proto.commonmodule.SourceKind', null, global);
goog.exportSymbol('proto.commonmodule.StateKind', null, global);
goog.exportSymbol('proto.commonmodule.StatusAndEventXCBR', null, global);
goog.exportSymbol('proto.commonmodule.StatusDPS', null, global);
goog.exportSymbol('proto.commonmodule.StatusINC', null, global);
goog.exportSymbol('proto.commonmodule.StatusINS', null, global);
goog.exportSymbol('proto.commonmodule.StatusISC', null, global);
goog.exportSymbol('proto.commonmodule.StatusMessageInfo', null, global);
goog.exportSymbol('proto.commonmodule.StatusSPS', null, global);
goog.exportSymbol('proto.commonmodule.StatusValue', null, global);
goog.exportSymbol('proto.commonmodule.StringEventAndStatusGGIO', null, global);
goog.exportSymbol('proto.commonmodule.SwitchCSG', null, global);
goog.exportSymbol('proto.commonmodule.SwitchPoint', null, global);
goog.exportSymbol('proto.commonmodule.SwitchingCapabilityKind', null, global);
goog.exportSymbol('proto.commonmodule.Terminal', null, global);
goog.exportSymbol('proto.commonmodule.TimeAccuracyKind', null, global);
goog.exportSymbol('proto.commonmodule.TimeQuality', null, global);
goog.exportSymbol('proto.commonmodule.Timestamp', null, global);
goog.exportSymbol('proto.commonmodule.Unit', null, global);
goog.exportSymbol('proto.commonmodule.UnitMultiplierKind', null, global);
goog.exportSymbol('proto.commonmodule.UnitSymbolKind', null, global);
goog.exportSymbol('proto.commonmodule.VSC', null, global);
goog.exportSymbol('proto.commonmodule.VSS', null, global);
goog.exportSymbol('proto.commonmodule.ValidityKind', null, global);
goog.exportSymbol('proto.commonmodule.Vector', null, global);
goog.exportSymbol('proto.commonmodule.VoltLimitModeKind', null, global);
goog.exportSymbol('proto.commonmodule.WYE', null, global);
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_FaultDirectionKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_FaultDirectionKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_FaultDirectionKind.displayName = 'proto.commonmodule.Optional_FaultDirectionKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_PhaseFaultDirectionKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_PhaseFaultDirectionKind.displayName = 'proto.commonmodule.Optional_PhaseFaultDirectionKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ACD = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ACD, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ACD.displayName = 'proto.commonmodule.ACD';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.IdentifiedObject = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.IdentifiedObject, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.IdentifiedObject.displayName = 'proto.commonmodule.IdentifiedObject';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ACDCTerminal = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ACDCTerminal, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ACDCTerminal.displayName = 'proto.commonmodule.ACDCTerminal';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_UnitSymbolKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_UnitSymbolKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_UnitSymbolKind.displayName = 'proto.commonmodule.Optional_UnitSymbolKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_UnitMultiplierKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_UnitMultiplierKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_UnitMultiplierKind.displayName = 'proto.commonmodule.Optional_UnitMultiplierKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ActivePower = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ActivePower, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ActivePower.displayName = 'proto.commonmodule.ActivePower';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_PhaseCodeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_PhaseCodeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_PhaseCodeKind.displayName = 'proto.commonmodule.Optional_PhaseCodeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Unit = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Unit, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Unit.displayName = 'proto.commonmodule.Unit';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_ValidityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_ValidityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_ValidityKind.displayName = 'proto.commonmodule.Optional_ValidityKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.DetailQual = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.DetailQual, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.DetailQual.displayName = 'proto.commonmodule.DetailQual';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_SourceKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_SourceKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_SourceKind.displayName = 'proto.commonmodule.Optional_SourceKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Quality = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Quality, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Quality.displayName = 'proto.commonmodule.Quality';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_TimeAccuracyKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_TimeAccuracyKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_TimeAccuracyKind.displayName = 'proto.commonmodule.Optional_TimeAccuracyKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.TimeQuality = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.TimeQuality, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.TimeQuality.displayName = 'proto.commonmodule.TimeQuality';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Timestamp = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Timestamp, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Timestamp.displayName = 'proto.commonmodule.Timestamp';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.MV = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.MV, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.MV.displayName = 'proto.commonmodule.MV';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.LogicalNode = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.LogicalNode, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.LogicalNode.displayName = 'proto.commonmodule.LogicalNode';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.AnalogEventAndStatusGGIO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.AnalogEventAndStatusGGIO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.AnalogEventAndStatusGGIO.displayName = 'proto.commonmodule.AnalogEventAndStatusGGIO';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.NamedObject = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.NamedObject, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.NamedObject.displayName = 'proto.commonmodule.NamedObject';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ApplicationSystem = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ApplicationSystem, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ApplicationSystem.displayName = 'proto.commonmodule.ApplicationSystem';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ASG = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ASG, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ASG.displayName = 'proto.commonmodule.ASG';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.BCR = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.BCR, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.BCR.displayName = 'proto.commonmodule.BCR';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusSPS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusSPS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusSPS.displayName = 'proto.commonmodule.StatusSPS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.BooleanEventAndStatusGGIO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.BooleanEventAndStatusGGIO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.BooleanEventAndStatusGGIO.displayName = 'proto.commonmodule.BooleanEventAndStatusGGIO';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.CheckConditions = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.CheckConditions, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.CheckConditions.displayName = 'proto.commonmodule.CheckConditions';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Vector = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Vector, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Vector.displayName = 'proto.commonmodule.Vector';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.CMV = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.CMV, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.CMV.displayName = 'proto.commonmodule.CMV';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ConductingEquipment = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ConductingEquipment, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ConductingEquipment.displayName = 'proto.commonmodule.ConductingEquipment';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Terminal = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Terminal, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Terminal.displayName = 'proto.commonmodule.Terminal';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ConductingEquipmentTerminalReading = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ConductingEquipmentTerminalReading, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ConductingEquipmentTerminalReading.displayName = 'proto.commonmodule.ConductingEquipmentTerminalReading';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlAPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlAPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlAPC.displayName = 'proto.commonmodule.ControlAPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlDPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlDPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlDPC.displayName = 'proto.commonmodule.ControlDPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlTimestamp = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlTimestamp, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlTimestamp.displayName = 'proto.commonmodule.ControlTimestamp';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_ScheduleParameterKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_ScheduleParameterKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_ScheduleParameterKind.displayName = 'proto.commonmodule.Optional_ScheduleParameterKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENG_ScheduleParameter = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENG_ScheduleParameter, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENG_ScheduleParameter.displayName = 'proto.commonmodule.ENG_ScheduleParameter';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.SchedulePoint = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.commonmodule.SchedulePoint.repeatedFields_, null);
};
goog.inherits(proto.commonmodule.SchedulePoint, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.SchedulePoint.displayName = 'proto.commonmodule.SchedulePoint';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ScheduleCSG = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.commonmodule.ScheduleCSG.repeatedFields_, null);
};
goog.inherits(proto.commonmodule.ScheduleCSG, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ScheduleCSG.displayName = 'proto.commonmodule.ScheduleCSG';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlScheduleFSCH = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlScheduleFSCH, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlScheduleFSCH.displayName = 'proto.commonmodule.ControlScheduleFSCH';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.LogicalNodeForControl = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.LogicalNodeForControl, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.LogicalNodeForControl.displayName = 'proto.commonmodule.LogicalNodeForControl';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlFSCC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlFSCC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlFSCC.displayName = 'proto.commonmodule.ControlFSCC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlINC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlINC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlINC.displayName = 'proto.commonmodule.ControlINC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlING = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlING, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlING.displayName = 'proto.commonmodule.ControlING';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlISC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlISC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlISC.displayName = 'proto.commonmodule.ControlISC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.MessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.MessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.MessageInfo.displayName = 'proto.commonmodule.MessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlMessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlMessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlMessageInfo.displayName = 'proto.commonmodule.ControlMessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlSPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlSPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlSPC.displayName = 'proto.commonmodule.ControlSPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ControlValue = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ControlValue, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ControlValue.displayName = 'proto.commonmodule.ControlValue';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.DateTimeInterval = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.DateTimeInterval, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.DateTimeInterval.displayName = 'proto.commonmodule.DateTimeInterval';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.DEL = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.DEL, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.DEL.displayName = 'proto.commonmodule.DEL';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseDPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseDPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseDPC.displayName = 'proto.commonmodule.PhaseDPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.DiscreteControlXCBR = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.DiscreteControlXCBR, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.DiscreteControlXCBR.displayName = 'proto.commonmodule.DiscreteControlXCBR';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.EnergyConsumer = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.EnergyConsumer, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.EnergyConsumer.displayName = 'proto.commonmodule.EnergyConsumer';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_CalcMethodKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_CalcMethodKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_CalcMethodKind.displayName = 'proto.commonmodule.Optional_CalcMethodKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENG_CalcMethodKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENG_CalcMethodKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENG_CalcMethodKind.displayName = 'proto.commonmodule.ENG_CalcMethodKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_GridConnectModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_GridConnectModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_GridConnectModeKind.displayName = 'proto.commonmodule.Optional_GridConnectModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENG_GridConnectModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENG_GridConnectModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENG_GridConnectModeKind.displayName = 'proto.commonmodule.ENG_GridConnectModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_PFSignKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_PFSignKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_PFSignKind.displayName = 'proto.commonmodule.Optional_PFSignKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENG_PFSignKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENG_PFSignKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENG_PFSignKind.displayName = 'proto.commonmodule.ENG_PFSignKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_BehaviourModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_BehaviourModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_BehaviourModeKind.displayName = 'proto.commonmodule.Optional_BehaviourModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_BehaviourModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_BehaviourModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_BehaviourModeKind.displayName = 'proto.commonmodule.ENS_BehaviourModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_DERGeneratorStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_DERGeneratorStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_DERGeneratorStateKind.displayName = 'proto.commonmodule.Optional_DERGeneratorStateKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_DERGeneratorStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_DERGeneratorStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_DERGeneratorStateKind.displayName = 'proto.commonmodule.ENS_DERGeneratorStateKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_DynamicTestKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_DynamicTestKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_DynamicTestKind.displayName = 'proto.commonmodule.Optional_DynamicTestKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_DynamicTestKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_DynamicTestKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_DynamicTestKind.displayName = 'proto.commonmodule.ENS_DynamicTestKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_GridConnectModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_GridConnectModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_GridConnectModeKind.displayName = 'proto.commonmodule.ENS_GridConnectModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_HealthKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_HealthKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_HealthKind.displayName = 'proto.commonmodule.Optional_HealthKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_HealthKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_HealthKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_HealthKind.displayName = 'proto.commonmodule.ENS_HealthKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_SwitchingCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_SwitchingCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_SwitchingCapabilityKind.displayName = 'proto.commonmodule.Optional_SwitchingCapabilityKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ENS_SwitchingCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ENS_SwitchingCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ENS_SwitchingCapabilityKind.displayName = 'proto.commonmodule.ENS_SwitchingCapabilityKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ESS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ESS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ESS.displayName = 'proto.commonmodule.ESS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.EventMessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.EventMessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.EventMessageInfo.displayName = 'proto.commonmodule.EventMessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.EventValue = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.EventValue, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.EventValue.displayName = 'proto.commonmodule.EventValue';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ForecastValueSource = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ForecastValueSource, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ForecastValueSource.displayName = 'proto.commonmodule.ForecastValueSource';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ForecastIED = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ForecastIED, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ForecastIED.displayName = 'proto.commonmodule.ForecastIED';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ForecastValue = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ForecastValue, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ForecastValue.displayName = 'proto.commonmodule.ForecastValue';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusINS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusINS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusINS.displayName = 'proto.commonmodule.StatusINS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.IntegerEventAndStatusGGIO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.IntegerEventAndStatusGGIO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.IntegerEventAndStatusGGIO.displayName = 'proto.commonmodule.IntegerEventAndStatusGGIO';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.LogicalNodeForEventAndStatus = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.LogicalNodeForEventAndStatus, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.LogicalNodeForEventAndStatus.displayName = 'proto.commonmodule.LogicalNodeForEventAndStatus';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.MeasurementValue = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.MeasurementValue, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.MeasurementValue.displayName = 'proto.commonmodule.MeasurementValue';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Meter = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Meter, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Meter.displayName = 'proto.commonmodule.Meter';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.OptimizationMessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.OptimizationMessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.OptimizationMessageInfo.displayName = 'proto.commonmodule.OptimizationMessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseAPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseAPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseAPC.displayName = 'proto.commonmodule.PhaseAPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_DbPosKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_DbPosKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_DbPosKind.displayName = 'proto.commonmodule.Optional_DbPosKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusDPS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusDPS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusDPS.displayName = 'proto.commonmodule.StatusDPS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseDPS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseDPS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseDPS.displayName = 'proto.commonmodule.PhaseDPS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseINS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseINS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseINS.displayName = 'proto.commonmodule.PhaseINS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseISC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseISC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseISC.displayName = 'proto.commonmodule.PhaseISC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ReadingMMTN = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ReadingMMTN, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ReadingMMTN.displayName = 'proto.commonmodule.ReadingMMTN';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseMMTN = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseMMTN, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseMMTN.displayName = 'proto.commonmodule.PhaseMMTN';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_RecloseActionKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_RecloseActionKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_RecloseActionKind.displayName = 'proto.commonmodule.Optional_RecloseActionKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseRecloseAction = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseRecloseAction, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseRecloseAction.displayName = 'proto.commonmodule.PhaseRecloseAction';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseSPC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseSPC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseSPC.displayName = 'proto.commonmodule.PhaseSPC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PhaseSPS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PhaseSPS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PhaseSPS.displayName = 'proto.commonmodule.PhaseSPS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.PMG = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.PMG, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.PMG.displayName = 'proto.commonmodule.PMG';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.RampRate = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.RampRate, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.RampRate.displayName = 'proto.commonmodule.RampRate';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ReadingMessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ReadingMessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ReadingMessageInfo.displayName = 'proto.commonmodule.ReadingMessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ReadingMMTR = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ReadingMMTR, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ReadingMMTR.displayName = 'proto.commonmodule.ReadingMMTR';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.WYE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.WYE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.WYE.displayName = 'proto.commonmodule.WYE';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.ReadingMMXU = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.ReadingMMXU, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.ReadingMMXU.displayName = 'proto.commonmodule.ReadingMMXU';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusAndEventXCBR = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusAndEventXCBR, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusAndEventXCBR.displayName = 'proto.commonmodule.StatusAndEventXCBR';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusINC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusINC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusINC.displayName = 'proto.commonmodule.StatusINC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusISC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusISC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusISC.displayName = 'proto.commonmodule.StatusISC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusMessageInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusMessageInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusMessageInfo.displayName = 'proto.commonmodule.StatusMessageInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StatusValue = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StatusValue, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StatusValue.displayName = 'proto.commonmodule.StatusValue';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.VSS = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.VSS, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.VSS.displayName = 'proto.commonmodule.VSS';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.StringEventAndStatusGGIO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.StringEventAndStatusGGIO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.StringEventAndStatusGGIO.displayName = 'proto.commonmodule.StringEventAndStatusGGIO';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.SwitchPoint = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.SwitchPoint, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.SwitchPoint.displayName = 'proto.commonmodule.SwitchPoint';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.SwitchCSG = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.commonmodule.SwitchCSG.repeatedFields_, null);
};
goog.inherits(proto.commonmodule.SwitchCSG, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.SwitchCSG.displayName = 'proto.commonmodule.SwitchCSG';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.VSC = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.VSC, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.VSC.displayName = 'proto.commonmodule.VSC';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_ControlModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_ControlModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_ControlModeKind.displayName = 'proto.commonmodule.Optional_ControlModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_DirectionModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_DirectionModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_DirectionModeKind.displayName = 'proto.commonmodule.Optional_DirectionModeKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_ReactivePowerControlKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_ReactivePowerControlKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_ReactivePowerControlKind.displayName = 'proto.commonmodule.Optional_ReactivePowerControlKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_RealPowerControlKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_RealPowerControlKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_RealPowerControlKind.displayName = 'proto.commonmodule.Optional_RealPowerControlKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_StateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_StateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_StateKind.displayName = 'proto.commonmodule.Optional_StateKind';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.commonmodule.Optional_VoltLimitModeKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.commonmodule.Optional_VoltLimitModeKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.commonmodule.Optional_VoltLimitModeKind.displayName = 'proto.commonmodule.Optional_VoltLimitModeKind';
}



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_FaultDirectionKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_FaultDirectionKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_FaultDirectionKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_FaultDirectionKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_FaultDirectionKind}
 */
proto.commonmodule.Optional_FaultDirectionKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_FaultDirectionKind;
  return proto.commonmodule.Optional_FaultDirectionKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_FaultDirectionKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_FaultDirectionKind}
 */
proto.commonmodule.Optional_FaultDirectionKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.FaultDirectionKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_FaultDirectionKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_FaultDirectionKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_FaultDirectionKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_FaultDirectionKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional FaultDirectionKind value = 1;
 * @return {!proto.commonmodule.FaultDirectionKind}
 */
proto.commonmodule.Optional_FaultDirectionKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.FaultDirectionKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.FaultDirectionKind} value
 * @return {!proto.commonmodule.Optional_FaultDirectionKind} returns this
 */
proto.commonmodule.Optional_FaultDirectionKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_PhaseFaultDirectionKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_PhaseFaultDirectionKind;
  return proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_PhaseFaultDirectionKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.PhaseFaultDirectionKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_PhaseFaultDirectionKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional PhaseFaultDirectionKind value = 1;
 * @return {!proto.commonmodule.PhaseFaultDirectionKind}
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.PhaseFaultDirectionKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.PhaseFaultDirectionKind} value
 * @return {!proto.commonmodule.Optional_PhaseFaultDirectionKind} returns this
 */
proto.commonmodule.Optional_PhaseFaultDirectionKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ACD.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ACD.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ACD} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ACD.toObject = function(includeInstance, msg) {
  var f, obj = {
    dirgeneral: jspb.Message.getFieldWithDefault(msg, 1, 0),
    dirneut: (f = msg.getDirneut()) && proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject(includeInstance, f),
    dirphsa: (f = msg.getDirphsa()) && proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject(includeInstance, f),
    dirphsb: (f = msg.getDirphsb()) && proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject(includeInstance, f),
    dirphsc: (f = msg.getDirphsc()) && proto.commonmodule.Optional_PhaseFaultDirectionKind.toObject(includeInstance, f),
    general: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
    neut: (f = msg.getNeut()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ACD}
 */
proto.commonmodule.ACD.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ACD;
  return proto.commonmodule.ACD.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ACD} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ACD}
 */
proto.commonmodule.ACD.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.FaultDirectionKind} */ (reader.readEnum());
      msg.setDirgeneral(value);
      break;
    case 2:
      var value = new proto.commonmodule.Optional_PhaseFaultDirectionKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader);
      msg.setDirneut(value);
      break;
    case 3:
      var value = new proto.commonmodule.Optional_PhaseFaultDirectionKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader);
      msg.setDirphsa(value);
      break;
    case 4:
      var value = new proto.commonmodule.Optional_PhaseFaultDirectionKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader);
      msg.setDirphsb(value);
      break;
    case 5:
      var value = new proto.commonmodule.Optional_PhaseFaultDirectionKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseFaultDirectionKind.deserializeBinaryFromReader);
      msg.setDirphsc(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setGeneral(value);
      break;
    case 7:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setNeut(value);
      break;
    case 8:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 9:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 10:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ACD.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ACD.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ACD} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ACD.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDirgeneral();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getDirneut();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter
    );
  }
  f = message.getDirphsa();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter
    );
  }
  f = message.getDirphsb();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter
    );
  }
  f = message.getDirphsc();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.Optional_PhaseFaultDirectionKind.serializeBinaryToWriter
    );
  }
  f = message.getGeneral();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getNeut();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional FaultDirectionKind dirGeneral = 1;
 * @return {!proto.commonmodule.FaultDirectionKind}
 */
proto.commonmodule.ACD.prototype.getDirgeneral = function() {
  return /** @type {!proto.commonmodule.FaultDirectionKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.FaultDirectionKind} value
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.setDirgeneral = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional Optional_PhaseFaultDirectionKind dirNeut = 2;
 * @return {?proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.ACD.prototype.getDirneut = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseFaultDirectionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseFaultDirectionKind, 2));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseFaultDirectionKind|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setDirneut = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearDirneut = function() {
  return this.setDirneut(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasDirneut = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Optional_PhaseFaultDirectionKind dirPhsA = 3;
 * @return {?proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.ACD.prototype.getDirphsa = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseFaultDirectionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseFaultDirectionKind, 3));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseFaultDirectionKind|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setDirphsa = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearDirphsa = function() {
  return this.setDirphsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasDirphsa = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional Optional_PhaseFaultDirectionKind dirPhsB = 4;
 * @return {?proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.ACD.prototype.getDirphsb = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseFaultDirectionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseFaultDirectionKind, 4));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseFaultDirectionKind|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setDirphsb = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearDirphsb = function() {
  return this.setDirphsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasDirphsb = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional Optional_PhaseFaultDirectionKind dirPhsC = 5;
 * @return {?proto.commonmodule.Optional_PhaseFaultDirectionKind}
 */
proto.commonmodule.ACD.prototype.getDirphsc = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseFaultDirectionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseFaultDirectionKind, 5));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseFaultDirectionKind|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setDirphsc = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearDirphsc = function() {
  return this.setDirphsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasDirphsc = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional bool general = 6;
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.getGeneral = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.setGeneral = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional google.protobuf.BoolValue neut = 7;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ACD.prototype.getNeut = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 7));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setNeut = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearNeut = function() {
  return this.setNeut(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasNeut = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional google.protobuf.BoolValue phsA = 8;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ACD.prototype.getPhsa = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 8));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional google.protobuf.BoolValue phsB = 9;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ACD.prototype.getPhsb = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 9));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional google.protobuf.BoolValue phsC = 10;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ACD.prototype.getPhsc = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 10));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ACD} returns this
*/
proto.commonmodule.ACD.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACD} returns this
 */
proto.commonmodule.ACD.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACD.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 10) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.IdentifiedObject.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.IdentifiedObject.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.IdentifiedObject} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.IdentifiedObject.toObject = function(includeInstance, msg) {
  var f, obj = {
    description: (f = msg.getDescription()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
    mrid: (f = msg.getMrid()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
    name: (f = msg.getName()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.IdentifiedObject.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.IdentifiedObject;
  return proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.IdentifiedObject} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setDescription(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setMrid(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.IdentifiedObject.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.IdentifiedObject.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.IdentifiedObject} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.IdentifiedObject.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDescription();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getMrid();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getName();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.StringValue description = 1;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.IdentifiedObject.prototype.getDescription = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 1));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.IdentifiedObject} returns this
*/
proto.commonmodule.IdentifiedObject.prototype.setDescription = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IdentifiedObject} returns this
 */
proto.commonmodule.IdentifiedObject.prototype.clearDescription = function() {
  return this.setDescription(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IdentifiedObject.prototype.hasDescription = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.StringValue mRID = 2;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.IdentifiedObject.prototype.getMrid = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 2));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.IdentifiedObject} returns this
*/
proto.commonmodule.IdentifiedObject.prototype.setMrid = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IdentifiedObject} returns this
 */
proto.commonmodule.IdentifiedObject.prototype.clearMrid = function() {
  return this.setMrid(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IdentifiedObject.prototype.hasMrid = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.StringValue name = 3;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.IdentifiedObject.prototype.getName = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 3));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.IdentifiedObject} returns this
*/
proto.commonmodule.IdentifiedObject.prototype.setName = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IdentifiedObject} returns this
 */
proto.commonmodule.IdentifiedObject.prototype.clearName = function() {
  return this.setName(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IdentifiedObject.prototype.hasName = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ACDCTerminal.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ACDCTerminal.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ACDCTerminal} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ACDCTerminal.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f),
    connected: (f = msg.getConnected()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    sequencenumber: (f = msg.getSequencenumber()) && google_protobuf_wrappers_pb.Int32Value.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ACDCTerminal}
 */
proto.commonmodule.ACDCTerminal.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ACDCTerminal;
  return proto.commonmodule.ACDCTerminal.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ACDCTerminal} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ACDCTerminal}
 */
proto.commonmodule.ACDCTerminal.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setConnected(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.Int32Value;
      reader.readMessage(value,google_protobuf_wrappers_pb.Int32Value.deserializeBinaryFromReader);
      msg.setSequencenumber(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ACDCTerminal.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ACDCTerminal.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ACDCTerminal} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ACDCTerminal.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
  f = message.getConnected();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getSequencenumber();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.Int32Value.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.ACDCTerminal.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.ACDCTerminal} returns this
*/
proto.commonmodule.ACDCTerminal.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACDCTerminal} returns this
 */
proto.commonmodule.ACDCTerminal.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACDCTerminal.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.BoolValue connected = 2;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ACDCTerminal.prototype.getConnected = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 2));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ACDCTerminal} returns this
*/
proto.commonmodule.ACDCTerminal.prototype.setConnected = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACDCTerminal} returns this
 */
proto.commonmodule.ACDCTerminal.prototype.clearConnected = function() {
  return this.setConnected(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACDCTerminal.prototype.hasConnected = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.Int32Value sequenceNumber = 3;
 * @return {?proto.google.protobuf.Int32Value}
 */
proto.commonmodule.ACDCTerminal.prototype.getSequencenumber = function() {
  return /** @type{?proto.google.protobuf.Int32Value} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.Int32Value, 3));
};


/**
 * @param {?proto.google.protobuf.Int32Value|undefined} value
 * @return {!proto.commonmodule.ACDCTerminal} returns this
*/
proto.commonmodule.ACDCTerminal.prototype.setSequencenumber = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ACDCTerminal} returns this
 */
proto.commonmodule.ACDCTerminal.prototype.clearSequencenumber = function() {
  return this.setSequencenumber(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ACDCTerminal.prototype.hasSequencenumber = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_UnitSymbolKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_UnitSymbolKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_UnitSymbolKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_UnitSymbolKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_UnitSymbolKind}
 */
proto.commonmodule.Optional_UnitSymbolKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_UnitSymbolKind;
  return proto.commonmodule.Optional_UnitSymbolKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_UnitSymbolKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_UnitSymbolKind}
 */
proto.commonmodule.Optional_UnitSymbolKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.UnitSymbolKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_UnitSymbolKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_UnitSymbolKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_UnitSymbolKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_UnitSymbolKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional UnitSymbolKind value = 1;
 * @return {!proto.commonmodule.UnitSymbolKind}
 */
proto.commonmodule.Optional_UnitSymbolKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.UnitSymbolKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.UnitSymbolKind} value
 * @return {!proto.commonmodule.Optional_UnitSymbolKind} returns this
 */
proto.commonmodule.Optional_UnitSymbolKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_UnitMultiplierKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_UnitMultiplierKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_UnitMultiplierKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_UnitMultiplierKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_UnitMultiplierKind}
 */
proto.commonmodule.Optional_UnitMultiplierKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_UnitMultiplierKind;
  return proto.commonmodule.Optional_UnitMultiplierKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_UnitMultiplierKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_UnitMultiplierKind}
 */
proto.commonmodule.Optional_UnitMultiplierKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.UnitMultiplierKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_UnitMultiplierKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_UnitMultiplierKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_UnitMultiplierKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_UnitMultiplierKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional UnitMultiplierKind value = 1;
 * @return {!proto.commonmodule.UnitMultiplierKind}
 */
proto.commonmodule.Optional_UnitMultiplierKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.UnitMultiplierKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.UnitMultiplierKind} value
 * @return {!proto.commonmodule.Optional_UnitMultiplierKind} returns this
 */
proto.commonmodule.Optional_UnitMultiplierKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ActivePower.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ActivePower.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ActivePower} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ActivePower.toObject = function(includeInstance, msg) {
  var f, obj = {
    multiplier: (f = msg.getMultiplier()) && proto.commonmodule.Optional_UnitMultiplierKind.toObject(includeInstance, f),
    unit: (f = msg.getUnit()) && proto.commonmodule.Optional_UnitSymbolKind.toObject(includeInstance, f),
    value: (f = msg.getValue()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ActivePower}
 */
proto.commonmodule.ActivePower.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ActivePower;
  return proto.commonmodule.ActivePower.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ActivePower} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ActivePower}
 */
proto.commonmodule.ActivePower.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Optional_UnitMultiplierKind;
      reader.readMessage(value,proto.commonmodule.Optional_UnitMultiplierKind.deserializeBinaryFromReader);
      msg.setMultiplier(value);
      break;
    case 2:
      var value = new proto.commonmodule.Optional_UnitSymbolKind;
      reader.readMessage(value,proto.commonmodule.Optional_UnitSymbolKind.deserializeBinaryFromReader);
      msg.setUnit(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ActivePower.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ActivePower.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ActivePower} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ActivePower.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMultiplier();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Optional_UnitMultiplierKind.serializeBinaryToWriter
    );
  }
  f = message.getUnit();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Optional_UnitSymbolKind.serializeBinaryToWriter
    );
  }
  f = message.getValue();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional Optional_UnitMultiplierKind multiplier = 1;
 * @return {?proto.commonmodule.Optional_UnitMultiplierKind}
 */
proto.commonmodule.ActivePower.prototype.getMultiplier = function() {
  return /** @type{?proto.commonmodule.Optional_UnitMultiplierKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_UnitMultiplierKind, 1));
};


/**
 * @param {?proto.commonmodule.Optional_UnitMultiplierKind|undefined} value
 * @return {!proto.commonmodule.ActivePower} returns this
*/
proto.commonmodule.ActivePower.prototype.setMultiplier = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ActivePower} returns this
 */
proto.commonmodule.ActivePower.prototype.clearMultiplier = function() {
  return this.setMultiplier(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ActivePower.prototype.hasMultiplier = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Optional_UnitSymbolKind unit = 2;
 * @return {?proto.commonmodule.Optional_UnitSymbolKind}
 */
proto.commonmodule.ActivePower.prototype.getUnit = function() {
  return /** @type{?proto.commonmodule.Optional_UnitSymbolKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_UnitSymbolKind, 2));
};


/**
 * @param {?proto.commonmodule.Optional_UnitSymbolKind|undefined} value
 * @return {!proto.commonmodule.ActivePower} returns this
*/
proto.commonmodule.ActivePower.prototype.setUnit = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ActivePower} returns this
 */
proto.commonmodule.ActivePower.prototype.clearUnit = function() {
  return this.setUnit(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ActivePower.prototype.hasUnit = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.FloatValue value = 3;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.commonmodule.ActivePower.prototype.getValue = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 3));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.commonmodule.ActivePower} returns this
*/
proto.commonmodule.ActivePower.prototype.setValue = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ActivePower} returns this
 */
proto.commonmodule.ActivePower.prototype.clearValue = function() {
  return this.setValue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ActivePower.prototype.hasValue = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_PhaseCodeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_PhaseCodeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_PhaseCodeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PhaseCodeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.Optional_PhaseCodeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_PhaseCodeKind;
  return proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_PhaseCodeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.PhaseCodeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_PhaseCodeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_PhaseCodeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional PhaseCodeKind value = 1;
 * @return {!proto.commonmodule.PhaseCodeKind}
 */
proto.commonmodule.Optional_PhaseCodeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.PhaseCodeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.PhaseCodeKind} value
 * @return {!proto.commonmodule.Optional_PhaseCodeKind} returns this
 */
proto.commonmodule.Optional_PhaseCodeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Unit.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Unit.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Unit} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Unit.toObject = function(includeInstance, msg) {
  var f, obj = {
    multiplier: (f = msg.getMultiplier()) && proto.commonmodule.Optional_UnitMultiplierKind.toObject(includeInstance, f),
    siunit: jspb.Message.getFieldWithDefault(msg, 2, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Unit}
 */
proto.commonmodule.Unit.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Unit;
  return proto.commonmodule.Unit.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Unit} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Unit}
 */
proto.commonmodule.Unit.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Optional_UnitMultiplierKind;
      reader.readMessage(value,proto.commonmodule.Optional_UnitMultiplierKind.deserializeBinaryFromReader);
      msg.setMultiplier(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.UnitSymbolKind} */ (reader.readEnum());
      msg.setSiunit(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Unit.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Unit.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Unit} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Unit.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMultiplier();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Optional_UnitMultiplierKind.serializeBinaryToWriter
    );
  }
  f = message.getSiunit();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
};


/**
 * optional Optional_UnitMultiplierKind multiplier = 1;
 * @return {?proto.commonmodule.Optional_UnitMultiplierKind}
 */
proto.commonmodule.Unit.prototype.getMultiplier = function() {
  return /** @type{?proto.commonmodule.Optional_UnitMultiplierKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_UnitMultiplierKind, 1));
};


/**
 * @param {?proto.commonmodule.Optional_UnitMultiplierKind|undefined} value
 * @return {!proto.commonmodule.Unit} returns this
*/
proto.commonmodule.Unit.prototype.setMultiplier = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Unit} returns this
 */
proto.commonmodule.Unit.prototype.clearMultiplier = function() {
  return this.setMultiplier(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Unit.prototype.hasMultiplier = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional UnitSymbolKind SIUnit = 2;
 * @return {!proto.commonmodule.UnitSymbolKind}
 */
proto.commonmodule.Unit.prototype.getSiunit = function() {
  return /** @type {!proto.commonmodule.UnitSymbolKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.UnitSymbolKind} value
 * @return {!proto.commonmodule.Unit} returns this
 */
proto.commonmodule.Unit.prototype.setSiunit = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_ValidityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_ValidityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_ValidityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ValidityKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_ValidityKind}
 */
proto.commonmodule.Optional_ValidityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_ValidityKind;
  return proto.commonmodule.Optional_ValidityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_ValidityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_ValidityKind}
 */
proto.commonmodule.Optional_ValidityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.ValidityKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_ValidityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_ValidityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_ValidityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ValidityKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional ValidityKind value = 1;
 * @return {!proto.commonmodule.ValidityKind}
 */
proto.commonmodule.Optional_ValidityKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.ValidityKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.ValidityKind} value
 * @return {!proto.commonmodule.Optional_ValidityKind} returns this
 */
proto.commonmodule.Optional_ValidityKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.DetailQual.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.DetailQual.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.DetailQual} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DetailQual.toObject = function(includeInstance, msg) {
  var f, obj = {
    badreference: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
    failure: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
    inaccurate: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
    inconsistent: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
    olddata: jspb.Message.getBooleanFieldWithDefault(msg, 5, false),
    oscillatory: jspb.Message.getBooleanFieldWithDefault(msg, 6, false),
    outofrange: jspb.Message.getBooleanFieldWithDefault(msg, 7, false),
    overflow: jspb.Message.getBooleanFieldWithDefault(msg, 8, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.DetailQual}
 */
proto.commonmodule.DetailQual.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.DetailQual;
  return proto.commonmodule.DetailQual.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.DetailQual} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.DetailQual}
 */
proto.commonmodule.DetailQual.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setBadreference(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setFailure(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setInaccurate(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setInconsistent(value);
      break;
    case 5:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setOlddata(value);
      break;
    case 6:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setOscillatory(value);
      break;
    case 7:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setOutofrange(value);
      break;
    case 8:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setOverflow(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.DetailQual.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.DetailQual.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.DetailQual} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DetailQual.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getBadreference();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getFailure();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getInaccurate();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getInconsistent();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getOlddata();
  if (f) {
    writer.writeBool(
      5,
      f
    );
  }
  f = message.getOscillatory();
  if (f) {
    writer.writeBool(
      6,
      f
    );
  }
  f = message.getOutofrange();
  if (f) {
    writer.writeBool(
      7,
      f
    );
  }
  f = message.getOverflow();
  if (f) {
    writer.writeBool(
      8,
      f
    );
  }
};


/**
 * optional bool badReference = 1;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getBadreference = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setBadreference = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * optional bool failure = 2;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getFailure = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setFailure = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional bool inaccurate = 3;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getInaccurate = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setInaccurate = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional bool inconsistent = 4;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getInconsistent = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setInconsistent = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional bool oldData = 5;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getOlddata = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 5, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setOlddata = function(value) {
  return jspb.Message.setProto3BooleanField(this, 5, value);
};


/**
 * optional bool oscillatory = 6;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getOscillatory = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 6, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setOscillatory = function(value) {
  return jspb.Message.setProto3BooleanField(this, 6, value);
};


/**
 * optional bool outOfRange = 7;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getOutofrange = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 7, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setOutofrange = function(value) {
  return jspb.Message.setProto3BooleanField(this, 7, value);
};


/**
 * optional bool overflow = 8;
 * @return {boolean}
 */
proto.commonmodule.DetailQual.prototype.getOverflow = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 8, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.DetailQual} returns this
 */
proto.commonmodule.DetailQual.prototype.setOverflow = function(value) {
  return jspb.Message.setProto3BooleanField(this, 8, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_SourceKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_SourceKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_SourceKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_SourceKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_SourceKind}
 */
proto.commonmodule.Optional_SourceKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_SourceKind;
  return proto.commonmodule.Optional_SourceKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_SourceKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_SourceKind}
 */
proto.commonmodule.Optional_SourceKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.SourceKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_SourceKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_SourceKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_SourceKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_SourceKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional SourceKind value = 1;
 * @return {!proto.commonmodule.SourceKind}
 */
proto.commonmodule.Optional_SourceKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.SourceKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.SourceKind} value
 * @return {!proto.commonmodule.Optional_SourceKind} returns this
 */
proto.commonmodule.Optional_SourceKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Quality.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Quality.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Quality} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Quality.toObject = function(includeInstance, msg) {
  var f, obj = {
    detailqual: (f = msg.getDetailqual()) && proto.commonmodule.DetailQual.toObject(includeInstance, f),
    operatorblocked: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
    source: jspb.Message.getFieldWithDefault(msg, 3, 0),
    test: jspb.Message.getBooleanFieldWithDefault(msg, 4, false),
    validity: jspb.Message.getFieldWithDefault(msg, 5, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Quality}
 */
proto.commonmodule.Quality.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Quality;
  return proto.commonmodule.Quality.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Quality} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Quality}
 */
proto.commonmodule.Quality.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.DetailQual;
      reader.readMessage(value,proto.commonmodule.DetailQual.deserializeBinaryFromReader);
      msg.setDetailqual(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setOperatorblocked(value);
      break;
    case 3:
      var value = /** @type {!proto.commonmodule.SourceKind} */ (reader.readEnum());
      msg.setSource(value);
      break;
    case 4:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setTest(value);
      break;
    case 5:
      var value = /** @type {!proto.commonmodule.ValidityKind} */ (reader.readEnum());
      msg.setValidity(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Quality.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Quality.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Quality} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Quality.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDetailqual();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.DetailQual.serializeBinaryToWriter
    );
  }
  f = message.getOperatorblocked();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getSource();
  if (f !== 0.0) {
    writer.writeEnum(
      3,
      f
    );
  }
  f = message.getTest();
  if (f) {
    writer.writeBool(
      4,
      f
    );
  }
  f = message.getValidity();
  if (f !== 0.0) {
    writer.writeEnum(
      5,
      f
    );
  }
};


/**
 * optional DetailQual detailQual = 1;
 * @return {?proto.commonmodule.DetailQual}
 */
proto.commonmodule.Quality.prototype.getDetailqual = function() {
  return /** @type{?proto.commonmodule.DetailQual} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.DetailQual, 1));
};


/**
 * @param {?proto.commonmodule.DetailQual|undefined} value
 * @return {!proto.commonmodule.Quality} returns this
*/
proto.commonmodule.Quality.prototype.setDetailqual = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Quality} returns this
 */
proto.commonmodule.Quality.prototype.clearDetailqual = function() {
  return this.setDetailqual(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Quality.prototype.hasDetailqual = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool operatorBlocked = 2;
 * @return {boolean}
 */
proto.commonmodule.Quality.prototype.getOperatorblocked = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.Quality} returns this
 */
proto.commonmodule.Quality.prototype.setOperatorblocked = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional SourceKind source = 3;
 * @return {!proto.commonmodule.SourceKind}
 */
proto.commonmodule.Quality.prototype.getSource = function() {
  return /** @type {!proto.commonmodule.SourceKind} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {!proto.commonmodule.SourceKind} value
 * @return {!proto.commonmodule.Quality} returns this
 */
proto.commonmodule.Quality.prototype.setSource = function(value) {
  return jspb.Message.setProto3EnumField(this, 3, value);
};


/**
 * optional bool test = 4;
 * @return {boolean}
 */
proto.commonmodule.Quality.prototype.getTest = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 4, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.Quality} returns this
 */
proto.commonmodule.Quality.prototype.setTest = function(value) {
  return jspb.Message.setProto3BooleanField(this, 4, value);
};


/**
 * optional ValidityKind validity = 5;
 * @return {!proto.commonmodule.ValidityKind}
 */
proto.commonmodule.Quality.prototype.getValidity = function() {
  return /** @type {!proto.commonmodule.ValidityKind} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {!proto.commonmodule.ValidityKind} value
 * @return {!proto.commonmodule.Quality} returns this
 */
proto.commonmodule.Quality.prototype.setValidity = function(value) {
  return jspb.Message.setProto3EnumField(this, 5, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_TimeAccuracyKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_TimeAccuracyKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_TimeAccuracyKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_TimeAccuracyKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_TimeAccuracyKind}
 */
proto.commonmodule.Optional_TimeAccuracyKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_TimeAccuracyKind;
  return proto.commonmodule.Optional_TimeAccuracyKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_TimeAccuracyKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_TimeAccuracyKind}
 */
proto.commonmodule.Optional_TimeAccuracyKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.TimeAccuracyKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_TimeAccuracyKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_TimeAccuracyKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_TimeAccuracyKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_TimeAccuracyKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional TimeAccuracyKind value = 1;
 * @return {!proto.commonmodule.TimeAccuracyKind}
 */
proto.commonmodule.Optional_TimeAccuracyKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.TimeAccuracyKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.TimeAccuracyKind} value
 * @return {!proto.commonmodule.Optional_TimeAccuracyKind} returns this
 */
proto.commonmodule.Optional_TimeAccuracyKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.TimeQuality.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.TimeQuality.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.TimeQuality} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.TimeQuality.toObject = function(includeInstance, msg) {
  var f, obj = {
    clockfailure: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
    clocknotsynchronized: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
    leapsecondsknown: jspb.Message.getBooleanFieldWithDefault(msg, 3, false),
    timeaccuracy: jspb.Message.getFieldWithDefault(msg, 4, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.TimeQuality}
 */
proto.commonmodule.TimeQuality.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.TimeQuality;
  return proto.commonmodule.TimeQuality.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.TimeQuality} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.TimeQuality}
 */
proto.commonmodule.TimeQuality.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setClockfailure(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setClocknotsynchronized(value);
      break;
    case 3:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setLeapsecondsknown(value);
      break;
    case 4:
      var value = /** @type {!proto.commonmodule.TimeAccuracyKind} */ (reader.readEnum());
      msg.setTimeaccuracy(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.TimeQuality.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.TimeQuality.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.TimeQuality} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.TimeQuality.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getClockfailure();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getClocknotsynchronized();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getLeapsecondsknown();
  if (f) {
    writer.writeBool(
      3,
      f
    );
  }
  f = message.getTimeaccuracy();
  if (f !== 0.0) {
    writer.writeEnum(
      4,
      f
    );
  }
};


/**
 * optional bool clockFailure = 1;
 * @return {boolean}
 */
proto.commonmodule.TimeQuality.prototype.getClockfailure = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.TimeQuality} returns this
 */
proto.commonmodule.TimeQuality.prototype.setClockfailure = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * optional bool clockNotSynchronized = 2;
 * @return {boolean}
 */
proto.commonmodule.TimeQuality.prototype.getClocknotsynchronized = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.TimeQuality} returns this
 */
proto.commonmodule.TimeQuality.prototype.setClocknotsynchronized = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional bool leapSecondsKnown = 3;
 * @return {boolean}
 */
proto.commonmodule.TimeQuality.prototype.getLeapsecondsknown = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 3, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.TimeQuality} returns this
 */
proto.commonmodule.TimeQuality.prototype.setLeapsecondsknown = function(value) {
  return jspb.Message.setProto3BooleanField(this, 3, value);
};


/**
 * optional TimeAccuracyKind timeAccuracy = 4;
 * @return {!proto.commonmodule.TimeAccuracyKind}
 */
proto.commonmodule.TimeQuality.prototype.getTimeaccuracy = function() {
  return /** @type {!proto.commonmodule.TimeAccuracyKind} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {!proto.commonmodule.TimeAccuracyKind} value
 * @return {!proto.commonmodule.TimeQuality} returns this
 */
proto.commonmodule.TimeQuality.prototype.setTimeaccuracy = function(value) {
  return jspb.Message.setProto3EnumField(this, 4, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Timestamp.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Timestamp.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Timestamp} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Timestamp.toObject = function(includeInstance, msg) {
  var f, obj = {
    seconds: jspb.Message.getFieldWithDefault(msg, 2, 0),
    tq: (f = msg.getTq()) && proto.commonmodule.TimeQuality.toObject(includeInstance, f),
    nanoseconds: jspb.Message.getFieldWithDefault(msg, 4, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Timestamp}
 */
proto.commonmodule.Timestamp.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Timestamp;
  return proto.commonmodule.Timestamp.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Timestamp} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Timestamp}
 */
proto.commonmodule.Timestamp.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 2:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setSeconds(value);
      break;
    case 3:
      var value = new proto.commonmodule.TimeQuality;
      reader.readMessage(value,proto.commonmodule.TimeQuality.deserializeBinaryFromReader);
      msg.setTq(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readUint32());
      msg.setNanoseconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Timestamp.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Timestamp.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Timestamp} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Timestamp.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSeconds();
  if (f !== 0) {
    writer.writeUint64(
      2,
      f
    );
  }
  f = message.getTq();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.TimeQuality.serializeBinaryToWriter
    );
  }
  f = message.getNanoseconds();
  if (f !== 0) {
    writer.writeUint32(
      4,
      f
    );
  }
};


/**
 * optional uint64 seconds = 2;
 * @return {number}
 */
proto.commonmodule.Timestamp.prototype.getSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.Timestamp} returns this
 */
proto.commonmodule.Timestamp.prototype.setSeconds = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional TimeQuality tq = 3;
 * @return {?proto.commonmodule.TimeQuality}
 */
proto.commonmodule.Timestamp.prototype.getTq = function() {
  return /** @type{?proto.commonmodule.TimeQuality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.TimeQuality, 3));
};


/**
 * @param {?proto.commonmodule.TimeQuality|undefined} value
 * @return {!proto.commonmodule.Timestamp} returns this
*/
proto.commonmodule.Timestamp.prototype.setTq = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Timestamp} returns this
 */
proto.commonmodule.Timestamp.prototype.clearTq = function() {
  return this.setTq(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Timestamp.prototype.hasTq = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional uint32 nanoseconds = 4;
 * @return {number}
 */
proto.commonmodule.Timestamp.prototype.getNanoseconds = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.Timestamp} returns this
 */
proto.commonmodule.Timestamp.prototype.setNanoseconds = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.MV.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.MV.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.MV} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MV.toObject = function(includeInstance, msg) {
  var f, obj = {
    mag: jspb.Message.getFloatingPointFieldWithDefault(msg, 1, 0.0),
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f),
    units: (f = msg.getUnits()) && proto.commonmodule.Unit.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.MV}
 */
proto.commonmodule.MV.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.MV;
  return proto.commonmodule.MV.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.MV} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.MV}
 */
proto.commonmodule.MV.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setMag(value);
      break;
    case 2:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    case 4:
      var value = new proto.commonmodule.Unit;
      reader.readMessage(value,proto.commonmodule.Unit.deserializeBinaryFromReader);
      msg.setUnits(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.MV.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.MV.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.MV} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MV.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMag();
  if (f !== 0.0) {
    writer.writeDouble(
      1,
      f
    );
  }
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
  f = message.getUnits();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.Unit.serializeBinaryToWriter
    );
  }
};


/**
 * optional double mag = 1;
 * @return {number}
 */
proto.commonmodule.MV.prototype.getMag = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 1, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.MV} returns this
 */
proto.commonmodule.MV.prototype.setMag = function(value) {
  return jspb.Message.setProto3FloatField(this, 1, value);
};


/**
 * optional Quality q = 2;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.MV.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 2));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.MV} returns this
*/
proto.commonmodule.MV.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MV} returns this
 */
proto.commonmodule.MV.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MV.prototype.hasQ = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.MV.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.MV} returns this
*/
proto.commonmodule.MV.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MV} returns this
 */
proto.commonmodule.MV.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MV.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional Unit units = 4;
 * @return {?proto.commonmodule.Unit}
 */
proto.commonmodule.MV.prototype.getUnits = function() {
  return /** @type{?proto.commonmodule.Unit} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Unit, 4));
};


/**
 * @param {?proto.commonmodule.Unit|undefined} value
 * @return {!proto.commonmodule.MV} returns this
*/
proto.commonmodule.MV.prototype.setUnits = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MV} returns this
 */
proto.commonmodule.MV.prototype.clearUnits = function() {
  return this.setUnits(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MV.prototype.hasUnits = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.LogicalNode.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.LogicalNode.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.LogicalNode} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNode.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.LogicalNode}
 */
proto.commonmodule.LogicalNode.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.LogicalNode;
  return proto.commonmodule.LogicalNode.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.LogicalNode} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.LogicalNode}
 */
proto.commonmodule.LogicalNode.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.LogicalNode.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.LogicalNode.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.LogicalNode} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNode.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.LogicalNode.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.LogicalNode} returns this
*/
proto.commonmodule.LogicalNode.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNode} returns this
 */
proto.commonmodule.LogicalNode.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNode.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.AnalogEventAndStatusGGIO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.AnalogEventAndStatusGGIO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.AnalogEventAndStatusGGIO.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    anin: (f = msg.getAnin()) && proto.commonmodule.MV.toObject(includeInstance, f),
    phase: (f = msg.getPhase()) && proto.commonmodule.Optional_PhaseCodeKind.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.AnalogEventAndStatusGGIO;
  return proto.commonmodule.AnalogEventAndStatusGGIO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.AnalogEventAndStatusGGIO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setAnin(value);
      break;
    case 3:
      var value = new proto.commonmodule.Optional_PhaseCodeKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader);
      msg.setPhase(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.AnalogEventAndStatusGGIO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.AnalogEventAndStatusGGIO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.AnalogEventAndStatusGGIO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getAnin();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
  f = message.getPhase();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
*/
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional MV AnIn = 2;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.getAnin = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 2));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
*/
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.setAnin = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.clearAnin = function() {
  return this.setAnin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.hasAnin = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Optional_PhaseCodeKind Phase = 3;
 * @return {?proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.getPhase = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseCodeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseCodeKind, 3));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseCodeKind|undefined} value
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
*/
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.setPhase = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.AnalogEventAndStatusGGIO} returns this
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.clearPhase = function() {
  return this.setPhase(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.AnalogEventAndStatusGGIO.prototype.hasPhase = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.NamedObject.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.NamedObject.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.NamedObject} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.NamedObject.toObject = function(includeInstance, msg) {
  var f, obj = {
    description: (f = msg.getDescription()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
    name: (f = msg.getName()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.NamedObject}
 */
proto.commonmodule.NamedObject.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.NamedObject;
  return proto.commonmodule.NamedObject.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.NamedObject} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.NamedObject}
 */
proto.commonmodule.NamedObject.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setDescription(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.NamedObject.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.NamedObject.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.NamedObject} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.NamedObject.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDescription();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getName();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.StringValue description = 1;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.NamedObject.prototype.getDescription = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 1));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.NamedObject} returns this
*/
proto.commonmodule.NamedObject.prototype.setDescription = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.NamedObject} returns this
 */
proto.commonmodule.NamedObject.prototype.clearDescription = function() {
  return this.setDescription(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.NamedObject.prototype.hasDescription = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.StringValue name = 2;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.NamedObject.prototype.getName = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 2));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.NamedObject} returns this
*/
proto.commonmodule.NamedObject.prototype.setName = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.NamedObject} returns this
 */
proto.commonmodule.NamedObject.prototype.clearName = function() {
  return this.setName(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.NamedObject.prototype.hasName = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ApplicationSystem.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ApplicationSystem.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ApplicationSystem} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ApplicationSystem.toObject = function(includeInstance, msg) {
  var f, obj = {
    namedobject: (f = msg.getNamedobject()) && proto.commonmodule.NamedObject.toObject(includeInstance, f),
    mrid: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ApplicationSystem}
 */
proto.commonmodule.ApplicationSystem.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ApplicationSystem;
  return proto.commonmodule.ApplicationSystem.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ApplicationSystem} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ApplicationSystem}
 */
proto.commonmodule.ApplicationSystem.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.NamedObject;
      reader.readMessage(value,proto.commonmodule.NamedObject.deserializeBinaryFromReader);
      msg.setNamedobject(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setMrid(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ApplicationSystem.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ApplicationSystem.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ApplicationSystem} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ApplicationSystem.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNamedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.NamedObject.serializeBinaryToWriter
    );
  }
  f = message.getMrid();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional NamedObject namedObject = 1;
 * @return {?proto.commonmodule.NamedObject}
 */
proto.commonmodule.ApplicationSystem.prototype.getNamedobject = function() {
  return /** @type{?proto.commonmodule.NamedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.NamedObject, 1));
};


/**
 * @param {?proto.commonmodule.NamedObject|undefined} value
 * @return {!proto.commonmodule.ApplicationSystem} returns this
*/
proto.commonmodule.ApplicationSystem.prototype.setNamedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ApplicationSystem} returns this
 */
proto.commonmodule.ApplicationSystem.prototype.clearNamedobject = function() {
  return this.setNamedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ApplicationSystem.prototype.hasNamedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string mRID = 2;
 * @return {string}
 */
proto.commonmodule.ApplicationSystem.prototype.getMrid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.ApplicationSystem} returns this
 */
proto.commonmodule.ApplicationSystem.prototype.setMrid = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ASG.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ASG.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ASG} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ASG.toObject = function(includeInstance, msg) {
  var f, obj = {
    setmag: jspb.Message.getFloatingPointFieldWithDefault(msg, 1, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ASG}
 */
proto.commonmodule.ASG.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ASG;
  return proto.commonmodule.ASG.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ASG} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ASG}
 */
proto.commonmodule.ASG.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setSetmag(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ASG.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ASG.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ASG} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ASG.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSetmag();
  if (f !== 0.0) {
    writer.writeDouble(
      1,
      f
    );
  }
};


/**
 * optional double setMag = 1;
 * @return {number}
 */
proto.commonmodule.ASG.prototype.getSetmag = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 1, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ASG} returns this
 */
proto.commonmodule.ASG.prototype.setSetmag = function(value) {
  return jspb.Message.setProto3FloatField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.BCR.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.BCR.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.BCR} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.BCR.toObject = function(includeInstance, msg) {
  var f, obj = {
    actval: jspb.Message.getFieldWithDefault(msg, 1, 0),
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.BCR}
 */
proto.commonmodule.BCR.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.BCR;
  return proto.commonmodule.BCR.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.BCR} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.BCR}
 */
proto.commonmodule.BCR.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setActval(value);
      break;
    case 2:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.BCR.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.BCR.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.BCR} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.BCR.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getActval();
  if (f !== 0) {
    writer.writeInt64(
      1,
      f
    );
  }
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional int64 actVal = 1;
 * @return {number}
 */
proto.commonmodule.BCR.prototype.getActval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.BCR} returns this
 */
proto.commonmodule.BCR.prototype.setActval = function(value) {
  return jspb.Message.setProto3IntField(this, 1, value);
};


/**
 * optional Quality q = 2;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.BCR.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 2));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.BCR} returns this
*/
proto.commonmodule.BCR.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.BCR} returns this
 */
proto.commonmodule.BCR.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.BCR.prototype.hasQ = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.BCR.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.BCR} returns this
*/
proto.commonmodule.BCR.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.BCR} returns this
 */
proto.commonmodule.BCR.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.BCR.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusSPS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusSPS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusSPS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusSPS.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getBooleanFieldWithDefault(msg, 2, false),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusSPS}
 */
proto.commonmodule.StatusSPS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusSPS;
  return proto.commonmodule.StatusSPS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusSPS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusSPS}
 */
proto.commonmodule.StatusSPS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusSPS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusSPS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusSPS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusSPS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f) {
    writer.writeBool(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.StatusSPS.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.StatusSPS} returns this
*/
proto.commonmodule.StatusSPS.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusSPS} returns this
 */
proto.commonmodule.StatusSPS.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusSPS.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bool stVal = 2;
 * @return {boolean}
 */
proto.commonmodule.StatusSPS.prototype.getStval = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 2, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.StatusSPS} returns this
 */
proto.commonmodule.StatusSPS.prototype.setStval = function(value) {
  return jspb.Message.setProto3BooleanField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.StatusSPS.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.StatusSPS} returns this
*/
proto.commonmodule.StatusSPS.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusSPS} returns this
 */
proto.commonmodule.StatusSPS.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusSPS.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.BooleanEventAndStatusGGIO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.BooleanEventAndStatusGGIO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.BooleanEventAndStatusGGIO.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    ind: (f = msg.getInd()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f),
    phase: (f = msg.getPhase()) && proto.commonmodule.Optional_PhaseCodeKind.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.BooleanEventAndStatusGGIO;
  return proto.commonmodule.BooleanEventAndStatusGGIO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.BooleanEventAndStatusGGIO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setInd(value);
      break;
    case 3:
      var value = new proto.commonmodule.Optional_PhaseCodeKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader);
      msg.setPhase(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.BooleanEventAndStatusGGIO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.BooleanEventAndStatusGGIO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.BooleanEventAndStatusGGIO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getInd();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getPhase();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
*/
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional StatusSPS Ind = 2;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.getInd = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 2));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
*/
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.setInd = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.clearInd = function() {
  return this.setInd(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.hasInd = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Optional_PhaseCodeKind Phase = 3;
 * @return {?proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.getPhase = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseCodeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseCodeKind, 3));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseCodeKind|undefined} value
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
*/
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.setPhase = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.BooleanEventAndStatusGGIO} returns this
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.clearPhase = function() {
  return this.setPhase(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.BooleanEventAndStatusGGIO.prototype.hasPhase = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.CheckConditions.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.CheckConditions.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.CheckConditions} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.CheckConditions.toObject = function(includeInstance, msg) {
  var f, obj = {
    interlockcheck: (f = msg.getInterlockcheck()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    synchrocheck: (f = msg.getSynchrocheck()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.CheckConditions}
 */
proto.commonmodule.CheckConditions.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.CheckConditions;
  return proto.commonmodule.CheckConditions.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.CheckConditions} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.CheckConditions}
 */
proto.commonmodule.CheckConditions.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setInterlockcheck(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setSynchrocheck(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.CheckConditions.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.CheckConditions.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.CheckConditions} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.CheckConditions.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getInterlockcheck();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getSynchrocheck();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.BoolValue interlockCheck = 1;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.CheckConditions.prototype.getInterlockcheck = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 1));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.CheckConditions} returns this
*/
proto.commonmodule.CheckConditions.prototype.setInterlockcheck = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.CheckConditions} returns this
 */
proto.commonmodule.CheckConditions.prototype.clearInterlockcheck = function() {
  return this.setInterlockcheck(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.CheckConditions.prototype.hasInterlockcheck = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.BoolValue synchroCheck = 2;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.CheckConditions.prototype.getSynchrocheck = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 2));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.CheckConditions} returns this
*/
proto.commonmodule.CheckConditions.prototype.setSynchrocheck = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.CheckConditions} returns this
 */
proto.commonmodule.CheckConditions.prototype.clearSynchrocheck = function() {
  return this.setSynchrocheck(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.CheckConditions.prototype.hasSynchrocheck = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Vector.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Vector.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Vector} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Vector.toObject = function(includeInstance, msg) {
  var f, obj = {
    ang: (f = msg.getAng()) && google_protobuf_wrappers_pb.DoubleValue.toObject(includeInstance, f),
    mag: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Vector}
 */
proto.commonmodule.Vector.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Vector;
  return proto.commonmodule.Vector.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Vector} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Vector}
 */
proto.commonmodule.Vector.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.DoubleValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.DoubleValue.deserializeBinaryFromReader);
      msg.setAng(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setMag(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Vector.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Vector.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Vector} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Vector.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getAng();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.DoubleValue.serializeBinaryToWriter
    );
  }
  f = message.getMag();
  if (f !== 0.0) {
    writer.writeDouble(
      2,
      f
    );
  }
};


/**
 * optional google.protobuf.DoubleValue ang = 1;
 * @return {?proto.google.protobuf.DoubleValue}
 */
proto.commonmodule.Vector.prototype.getAng = function() {
  return /** @type{?proto.google.protobuf.DoubleValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.DoubleValue, 1));
};


/**
 * @param {?proto.google.protobuf.DoubleValue|undefined} value
 * @return {!proto.commonmodule.Vector} returns this
*/
proto.commonmodule.Vector.prototype.setAng = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Vector} returns this
 */
proto.commonmodule.Vector.prototype.clearAng = function() {
  return this.setAng(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Vector.prototype.hasAng = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional double mag = 2;
 * @return {number}
 */
proto.commonmodule.Vector.prototype.getMag = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.Vector} returns this
 */
proto.commonmodule.Vector.prototype.setMag = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.CMV.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.CMV.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.CMV} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.CMV.toObject = function(includeInstance, msg) {
  var f, obj = {
    cval: (f = msg.getCval()) && proto.commonmodule.Vector.toObject(includeInstance, f),
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.CMV}
 */
proto.commonmodule.CMV.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.CMV;
  return proto.commonmodule.CMV.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.CMV} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.CMV}
 */
proto.commonmodule.CMV.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Vector;
      reader.readMessage(value,proto.commonmodule.Vector.deserializeBinaryFromReader);
      msg.setCval(value);
      break;
    case 2:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.CMV.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.CMV.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.CMV} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.CMV.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCval();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Vector.serializeBinaryToWriter
    );
  }
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Vector cVal = 1;
 * @return {?proto.commonmodule.Vector}
 */
proto.commonmodule.CMV.prototype.getCval = function() {
  return /** @type{?proto.commonmodule.Vector} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Vector, 1));
};


/**
 * @param {?proto.commonmodule.Vector|undefined} value
 * @return {!proto.commonmodule.CMV} returns this
*/
proto.commonmodule.CMV.prototype.setCval = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.CMV} returns this
 */
proto.commonmodule.CMV.prototype.clearCval = function() {
  return this.setCval(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.CMV.prototype.hasCval = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Quality q = 2;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.CMV.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 2));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.CMV} returns this
*/
proto.commonmodule.CMV.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.CMV} returns this
 */
proto.commonmodule.CMV.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.CMV.prototype.hasQ = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.CMV.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.CMV} returns this
*/
proto.commonmodule.CMV.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.CMV} returns this
 */
proto.commonmodule.CMV.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.CMV.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ConductingEquipment.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ConductingEquipment.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ConductingEquipment} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ConductingEquipment.toObject = function(includeInstance, msg) {
  var f, obj = {
    namedobject: (f = msg.getNamedobject()) && proto.commonmodule.NamedObject.toObject(includeInstance, f),
    mrid: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ConductingEquipment}
 */
proto.commonmodule.ConductingEquipment.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ConductingEquipment;
  return proto.commonmodule.ConductingEquipment.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ConductingEquipment} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ConductingEquipment}
 */
proto.commonmodule.ConductingEquipment.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.NamedObject;
      reader.readMessage(value,proto.commonmodule.NamedObject.deserializeBinaryFromReader);
      msg.setNamedobject(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setMrid(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ConductingEquipment.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ConductingEquipment.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ConductingEquipment} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ConductingEquipment.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNamedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.NamedObject.serializeBinaryToWriter
    );
  }
  f = message.getMrid();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional NamedObject namedObject = 1;
 * @return {?proto.commonmodule.NamedObject}
 */
proto.commonmodule.ConductingEquipment.prototype.getNamedobject = function() {
  return /** @type{?proto.commonmodule.NamedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.NamedObject, 1));
};


/**
 * @param {?proto.commonmodule.NamedObject|undefined} value
 * @return {!proto.commonmodule.ConductingEquipment} returns this
*/
proto.commonmodule.ConductingEquipment.prototype.setNamedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ConductingEquipment} returns this
 */
proto.commonmodule.ConductingEquipment.prototype.clearNamedobject = function() {
  return this.setNamedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ConductingEquipment.prototype.hasNamedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string mRID = 2;
 * @return {string}
 */
proto.commonmodule.ConductingEquipment.prototype.getMrid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.ConductingEquipment} returns this
 */
proto.commonmodule.ConductingEquipment.prototype.setMrid = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Terminal.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Terminal.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Terminal} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Terminal.toObject = function(includeInstance, msg) {
  var f, obj = {
    acdcterminal: (f = msg.getAcdcterminal()) && proto.commonmodule.ACDCTerminal.toObject(includeInstance, f),
    phases: (f = msg.getPhases()) && proto.commonmodule.Optional_PhaseCodeKind.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Terminal}
 */
proto.commonmodule.Terminal.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Terminal;
  return proto.commonmodule.Terminal.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Terminal} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Terminal}
 */
proto.commonmodule.Terminal.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ACDCTerminal;
      reader.readMessage(value,proto.commonmodule.ACDCTerminal.deserializeBinaryFromReader);
      msg.setAcdcterminal(value);
      break;
    case 2:
      var value = new proto.commonmodule.Optional_PhaseCodeKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader);
      msg.setPhases(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Terminal.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Terminal.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Terminal} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Terminal.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getAcdcterminal();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ACDCTerminal.serializeBinaryToWriter
    );
  }
  f = message.getPhases();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional ACDCTerminal aCDCTerminal = 1;
 * @return {?proto.commonmodule.ACDCTerminal}
 */
proto.commonmodule.Terminal.prototype.getAcdcterminal = function() {
  return /** @type{?proto.commonmodule.ACDCTerminal} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ACDCTerminal, 1));
};


/**
 * @param {?proto.commonmodule.ACDCTerminal|undefined} value
 * @return {!proto.commonmodule.Terminal} returns this
*/
proto.commonmodule.Terminal.prototype.setAcdcterminal = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Terminal} returns this
 */
proto.commonmodule.Terminal.prototype.clearAcdcterminal = function() {
  return this.setAcdcterminal(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Terminal.prototype.hasAcdcterminal = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Optional_PhaseCodeKind phases = 2;
 * @return {?proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.Terminal.prototype.getPhases = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseCodeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseCodeKind, 2));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseCodeKind|undefined} value
 * @return {!proto.commonmodule.Terminal} returns this
*/
proto.commonmodule.Terminal.prototype.setPhases = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Terminal} returns this
 */
proto.commonmodule.Terminal.prototype.clearPhases = function() {
  return this.setPhases(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Terminal.prototype.hasPhases = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ConductingEquipmentTerminalReading.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ConductingEquipmentTerminalReading} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ConductingEquipmentTerminalReading.toObject = function(includeInstance, msg) {
  var f, obj = {
    terminal: (f = msg.getTerminal()) && proto.commonmodule.Terminal.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ConductingEquipmentTerminalReading}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ConductingEquipmentTerminalReading;
  return proto.commonmodule.ConductingEquipmentTerminalReading.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ConductingEquipmentTerminalReading} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ConductingEquipmentTerminalReading}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Terminal;
      reader.readMessage(value,proto.commonmodule.Terminal.deserializeBinaryFromReader);
      msg.setTerminal(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ConductingEquipmentTerminalReading.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ConductingEquipmentTerminalReading} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ConductingEquipmentTerminalReading.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTerminal();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Terminal.serializeBinaryToWriter
    );
  }
};


/**
 * optional Terminal terminal = 1;
 * @return {?proto.commonmodule.Terminal}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.getTerminal = function() {
  return /** @type{?proto.commonmodule.Terminal} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Terminal, 1));
};


/**
 * @param {?proto.commonmodule.Terminal|undefined} value
 * @return {!proto.commonmodule.ConductingEquipmentTerminalReading} returns this
*/
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.setTerminal = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ConductingEquipmentTerminalReading} returns this
 */
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.clearTerminal = function() {
  return this.setTerminal(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ConductingEquipmentTerminalReading.prototype.hasTerminal = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlAPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlAPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlAPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlAPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getFloatingPointFieldWithDefault(msg, 1, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlAPC}
 */
proto.commonmodule.ControlAPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlAPC;
  return proto.commonmodule.ControlAPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlAPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlAPC}
 */
proto.commonmodule.ControlAPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlAPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlAPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlAPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlAPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f !== 0.0) {
    writer.writeDouble(
      1,
      f
    );
  }
};


/**
 * optional double ctlVal = 1;
 * @return {number}
 */
proto.commonmodule.ControlAPC.prototype.getCtlval = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 1, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlAPC} returns this
 */
proto.commonmodule.ControlAPC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3FloatField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlDPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlDPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlDPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlDPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getBooleanFieldWithDefault(msg, 1, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlDPC}
 */
proto.commonmodule.ControlDPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlDPC;
  return proto.commonmodule.ControlDPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlDPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlDPC}
 */
proto.commonmodule.ControlDPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlDPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlDPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlDPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlDPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
};


/**
 * optional bool ctlVal = 1;
 * @return {boolean}
 */
proto.commonmodule.ControlDPC.prototype.getCtlval = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.ControlDPC} returns this
 */
proto.commonmodule.ControlDPC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlTimestamp.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlTimestamp.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlTimestamp} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlTimestamp.toObject = function(includeInstance, msg) {
  var f, obj = {
    seconds: jspb.Message.getFieldWithDefault(msg, 2, 0),
    nanoseconds: jspb.Message.getFieldWithDefault(msg, 3, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlTimestamp}
 */
proto.commonmodule.ControlTimestamp.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlTimestamp;
  return proto.commonmodule.ControlTimestamp.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlTimestamp} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlTimestamp}
 */
proto.commonmodule.ControlTimestamp.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 2:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setSeconds(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readUint32());
      msg.setNanoseconds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlTimestamp.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlTimestamp.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlTimestamp} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlTimestamp.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSeconds();
  if (f !== 0) {
    writer.writeUint64(
      2,
      f
    );
  }
  f = message.getNanoseconds();
  if (f !== 0) {
    writer.writeUint32(
      3,
      f
    );
  }
};


/**
 * optional uint64 seconds = 2;
 * @return {number}
 */
proto.commonmodule.ControlTimestamp.prototype.getSeconds = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlTimestamp} returns this
 */
proto.commonmodule.ControlTimestamp.prototype.setSeconds = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional uint32 nanoseconds = 3;
 * @return {number}
 */
proto.commonmodule.ControlTimestamp.prototype.getNanoseconds = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlTimestamp} returns this
 */
proto.commonmodule.ControlTimestamp.prototype.setNanoseconds = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_ScheduleParameterKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_ScheduleParameterKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_ScheduleParameterKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ScheduleParameterKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_ScheduleParameterKind}
 */
proto.commonmodule.Optional_ScheduleParameterKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_ScheduleParameterKind;
  return proto.commonmodule.Optional_ScheduleParameterKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_ScheduleParameterKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_ScheduleParameterKind}
 */
proto.commonmodule.Optional_ScheduleParameterKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.ScheduleParameterKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_ScheduleParameterKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_ScheduleParameterKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_ScheduleParameterKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ScheduleParameterKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional ScheduleParameterKind value = 1;
 * @return {!proto.commonmodule.ScheduleParameterKind}
 */
proto.commonmodule.Optional_ScheduleParameterKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.ScheduleParameterKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.ScheduleParameterKind} value
 * @return {!proto.commonmodule.Optional_ScheduleParameterKind} returns this
 */
proto.commonmodule.Optional_ScheduleParameterKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENG_ScheduleParameter.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENG_ScheduleParameter} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_ScheduleParameter.toObject = function(includeInstance, msg) {
  var f, obj = {
    scheduleparametertype: jspb.Message.getFieldWithDefault(msg, 1, 0),
    value: jspb.Message.getFloatingPointFieldWithDefault(msg, 2, 0.0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENG_ScheduleParameter}
 */
proto.commonmodule.ENG_ScheduleParameter.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENG_ScheduleParameter;
  return proto.commonmodule.ENG_ScheduleParameter.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENG_ScheduleParameter} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENG_ScheduleParameter}
 */
proto.commonmodule.ENG_ScheduleParameter.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.ScheduleParameterKind} */ (reader.readEnum());
      msg.setScheduleparametertype(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readDouble());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENG_ScheduleParameter.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENG_ScheduleParameter} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_ScheduleParameter.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getScheduleparametertype();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeDouble(
      2,
      f
    );
  }
};


/**
 * optional ScheduleParameterKind scheduleParameterType = 1;
 * @return {!proto.commonmodule.ScheduleParameterKind}
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.getScheduleparametertype = function() {
  return /** @type {!proto.commonmodule.ScheduleParameterKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.ScheduleParameterKind} value
 * @return {!proto.commonmodule.ENG_ScheduleParameter} returns this
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.setScheduleparametertype = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional double value = 2;
 * @return {number}
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.getValue = function() {
  return /** @type {number} */ (jspb.Message.getFloatingPointFieldWithDefault(this, 2, 0.0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ENG_ScheduleParameter} returns this
 */
proto.commonmodule.ENG_ScheduleParameter.prototype.setValue = function(value) {
  return jspb.Message.setProto3FloatField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.commonmodule.SchedulePoint.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.SchedulePoint.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.SchedulePoint.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.SchedulePoint} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SchedulePoint.toObject = function(includeInstance, msg) {
  var f, obj = {
    scheduleparameterList: jspb.Message.toObjectList(msg.getScheduleparameterList(),
    proto.commonmodule.ENG_ScheduleParameter.toObject, includeInstance),
    starttime: (f = msg.getStarttime()) && proto.commonmodule.ControlTimestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.SchedulePoint}
 */
proto.commonmodule.SchedulePoint.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.SchedulePoint;
  return proto.commonmodule.SchedulePoint.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.SchedulePoint} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.SchedulePoint}
 */
proto.commonmodule.SchedulePoint.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ENG_ScheduleParameter;
      reader.readMessage(value,proto.commonmodule.ENG_ScheduleParameter.deserializeBinaryFromReader);
      msg.addScheduleparameter(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlTimestamp;
      reader.readMessage(value,proto.commonmodule.ControlTimestamp.deserializeBinaryFromReader);
      msg.setStarttime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.SchedulePoint.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.SchedulePoint.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.SchedulePoint} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SchedulePoint.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getScheduleparameterList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.commonmodule.ENG_ScheduleParameter.serializeBinaryToWriter
    );
  }
  f = message.getStarttime();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlTimestamp.serializeBinaryToWriter
    );
  }
};


/**
 * repeated ENG_ScheduleParameter scheduleParameter = 1;
 * @return {!Array<!proto.commonmodule.ENG_ScheduleParameter>}
 */
proto.commonmodule.SchedulePoint.prototype.getScheduleparameterList = function() {
  return /** @type{!Array<!proto.commonmodule.ENG_ScheduleParameter>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.commonmodule.ENG_ScheduleParameter, 1));
};


/**
 * @param {!Array<!proto.commonmodule.ENG_ScheduleParameter>} value
 * @return {!proto.commonmodule.SchedulePoint} returns this
*/
proto.commonmodule.SchedulePoint.prototype.setScheduleparameterList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.commonmodule.ENG_ScheduleParameter=} opt_value
 * @param {number=} opt_index
 * @return {!proto.commonmodule.ENG_ScheduleParameter}
 */
proto.commonmodule.SchedulePoint.prototype.addScheduleparameter = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.commonmodule.ENG_ScheduleParameter, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.commonmodule.SchedulePoint} returns this
 */
proto.commonmodule.SchedulePoint.prototype.clearScheduleparameterList = function() {
  return this.setScheduleparameterList([]);
};


/**
 * optional ControlTimestamp startTime = 2;
 * @return {?proto.commonmodule.ControlTimestamp}
 */
proto.commonmodule.SchedulePoint.prototype.getStarttime = function() {
  return /** @type{?proto.commonmodule.ControlTimestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlTimestamp, 2));
};


/**
 * @param {?proto.commonmodule.ControlTimestamp|undefined} value
 * @return {!proto.commonmodule.SchedulePoint} returns this
*/
proto.commonmodule.SchedulePoint.prototype.setStarttime = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.SchedulePoint} returns this
 */
proto.commonmodule.SchedulePoint.prototype.clearStarttime = function() {
  return this.setStarttime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.SchedulePoint.prototype.hasStarttime = function() {
  return jspb.Message.getField(this, 2) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.commonmodule.ScheduleCSG.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ScheduleCSG.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ScheduleCSG.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ScheduleCSG} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ScheduleCSG.toObject = function(includeInstance, msg) {
  var f, obj = {
    schptsList: jspb.Message.toObjectList(msg.getSchptsList(),
    proto.commonmodule.SchedulePoint.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ScheduleCSG}
 */
proto.commonmodule.ScheduleCSG.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ScheduleCSG;
  return proto.commonmodule.ScheduleCSG.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ScheduleCSG} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ScheduleCSG}
 */
proto.commonmodule.ScheduleCSG.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.SchedulePoint;
      reader.readMessage(value,proto.commonmodule.SchedulePoint.deserializeBinaryFromReader);
      msg.addSchpts(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ScheduleCSG.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ScheduleCSG.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ScheduleCSG} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ScheduleCSG.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSchptsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.commonmodule.SchedulePoint.serializeBinaryToWriter
    );
  }
};


/**
 * repeated SchedulePoint schPts = 1;
 * @return {!Array<!proto.commonmodule.SchedulePoint>}
 */
proto.commonmodule.ScheduleCSG.prototype.getSchptsList = function() {
  return /** @type{!Array<!proto.commonmodule.SchedulePoint>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.commonmodule.SchedulePoint, 1));
};


/**
 * @param {!Array<!proto.commonmodule.SchedulePoint>} value
 * @return {!proto.commonmodule.ScheduleCSG} returns this
*/
proto.commonmodule.ScheduleCSG.prototype.setSchptsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.commonmodule.SchedulePoint=} opt_value
 * @param {number=} opt_index
 * @return {!proto.commonmodule.SchedulePoint}
 */
proto.commonmodule.ScheduleCSG.prototype.addSchpts = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.commonmodule.SchedulePoint, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.commonmodule.ScheduleCSG} returns this
 */
proto.commonmodule.ScheduleCSG.prototype.clearSchptsList = function() {
  return this.setSchptsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlScheduleFSCH.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlScheduleFSCH.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlScheduleFSCH} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlScheduleFSCH.toObject = function(includeInstance, msg) {
  var f, obj = {
    valacsg: (f = msg.getValacsg()) && proto.commonmodule.ScheduleCSG.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlScheduleFSCH}
 */
proto.commonmodule.ControlScheduleFSCH.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlScheduleFSCH;
  return proto.commonmodule.ControlScheduleFSCH.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlScheduleFSCH} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlScheduleFSCH}
 */
proto.commonmodule.ControlScheduleFSCH.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ScheduleCSG;
      reader.readMessage(value,proto.commonmodule.ScheduleCSG.deserializeBinaryFromReader);
      msg.setValacsg(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlScheduleFSCH.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlScheduleFSCH.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlScheduleFSCH} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlScheduleFSCH.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValacsg();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ScheduleCSG.serializeBinaryToWriter
    );
  }
};


/**
 * optional ScheduleCSG ValACSG = 1;
 * @return {?proto.commonmodule.ScheduleCSG}
 */
proto.commonmodule.ControlScheduleFSCH.prototype.getValacsg = function() {
  return /** @type{?proto.commonmodule.ScheduleCSG} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ScheduleCSG, 1));
};


/**
 * @param {?proto.commonmodule.ScheduleCSG|undefined} value
 * @return {!proto.commonmodule.ControlScheduleFSCH} returns this
*/
proto.commonmodule.ControlScheduleFSCH.prototype.setValacsg = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlScheduleFSCH} returns this
 */
proto.commonmodule.ControlScheduleFSCH.prototype.clearValacsg = function() {
  return this.setValacsg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlScheduleFSCH.prototype.hasValacsg = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.LogicalNodeForControl.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.LogicalNodeForControl.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.LogicalNodeForControl} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNodeForControl.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.LogicalNodeForControl}
 */
proto.commonmodule.LogicalNodeForControl.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.LogicalNodeForControl;
  return proto.commonmodule.LogicalNodeForControl.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.LogicalNodeForControl} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.LogicalNodeForControl}
 */
proto.commonmodule.LogicalNodeForControl.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.LogicalNodeForControl.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.LogicalNodeForControl.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.LogicalNodeForControl} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNodeForControl.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.LogicalNodeForControl.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForControl} returns this
*/
proto.commonmodule.LogicalNodeForControl.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForControl} returns this
 */
proto.commonmodule.LogicalNodeForControl.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForControl.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlFSCC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlFSCC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlFSCC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlFSCC.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && proto.commonmodule.LogicalNodeForControl.toObject(includeInstance, f),
    controlschedulefsch: (f = msg.getControlschedulefsch()) && proto.commonmodule.ControlScheduleFSCH.toObject(includeInstance, f),
    islandcontrolschedulefsch: (f = msg.getIslandcontrolschedulefsch()) && proto.commonmodule.ControlScheduleFSCH.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlFSCC}
 */
proto.commonmodule.ControlFSCC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlFSCC;
  return proto.commonmodule.ControlFSCC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlFSCC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlFSCC}
 */
proto.commonmodule.ControlFSCC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNodeForControl;
      reader.readMessage(value,proto.commonmodule.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlScheduleFSCH;
      reader.readMessage(value,proto.commonmodule.ControlScheduleFSCH.deserializeBinaryFromReader);
      msg.setControlschedulefsch(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlScheduleFSCH;
      reader.readMessage(value,proto.commonmodule.ControlScheduleFSCH.deserializeBinaryFromReader);
      msg.setIslandcontrolschedulefsch(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlFSCC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlFSCC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlFSCC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlFSCC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getControlschedulefsch();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlScheduleFSCH.serializeBinaryToWriter
    );
  }
  f = message.getIslandcontrolschedulefsch();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlScheduleFSCH.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.commonmodule.ControlFSCC.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.commonmodule.ControlFSCC} returns this
*/
proto.commonmodule.ControlFSCC.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlFSCC} returns this
 */
proto.commonmodule.ControlFSCC.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlFSCC.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlScheduleFSCH controlScheduleFSCH = 2;
 * @return {?proto.commonmodule.ControlScheduleFSCH}
 */
proto.commonmodule.ControlFSCC.prototype.getControlschedulefsch = function() {
  return /** @type{?proto.commonmodule.ControlScheduleFSCH} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlScheduleFSCH, 2));
};


/**
 * @param {?proto.commonmodule.ControlScheduleFSCH|undefined} value
 * @return {!proto.commonmodule.ControlFSCC} returns this
*/
proto.commonmodule.ControlFSCC.prototype.setControlschedulefsch = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlFSCC} returns this
 */
proto.commonmodule.ControlFSCC.prototype.clearControlschedulefsch = function() {
  return this.setControlschedulefsch(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlFSCC.prototype.hasControlschedulefsch = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlScheduleFSCH islandControlScheduleFSCH = 3;
 * @return {?proto.commonmodule.ControlScheduleFSCH}
 */
proto.commonmodule.ControlFSCC.prototype.getIslandcontrolschedulefsch = function() {
  return /** @type{?proto.commonmodule.ControlScheduleFSCH} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlScheduleFSCH, 3));
};


/**
 * @param {?proto.commonmodule.ControlScheduleFSCH|undefined} value
 * @return {!proto.commonmodule.ControlFSCC} returns this
*/
proto.commonmodule.ControlFSCC.prototype.setIslandcontrolschedulefsch = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlFSCC} returns this
 */
proto.commonmodule.ControlFSCC.prototype.clearIslandcontrolschedulefsch = function() {
  return this.setIslandcontrolschedulefsch(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlFSCC.prototype.hasIslandcontrolschedulefsch = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlINC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlINC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlINC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlINC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlINC}
 */
proto.commonmodule.ControlINC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlINC;
  return proto.commonmodule.ControlINC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlINC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlINC}
 */
proto.commonmodule.ControlINC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlINC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlINC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlINC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlINC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f !== 0) {
    writer.writeInt32(
      1,
      f
    );
  }
};


/**
 * optional int32 ctlVal = 1;
 * @return {number}
 */
proto.commonmodule.ControlINC.prototype.getCtlval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlINC} returns this
 */
proto.commonmodule.ControlINC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3IntField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlING.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlING.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlING} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlING.toObject = function(includeInstance, msg) {
  var f, obj = {
    setval: jspb.Message.getFieldWithDefault(msg, 1, 0),
    units: (f = msg.getUnits()) && proto.commonmodule.Unit.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlING}
 */
proto.commonmodule.ControlING.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlING;
  return proto.commonmodule.ControlING.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlING} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlING}
 */
proto.commonmodule.ControlING.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setSetval(value);
      break;
    case 2:
      var value = new proto.commonmodule.Unit;
      reader.readMessage(value,proto.commonmodule.Unit.deserializeBinaryFromReader);
      msg.setUnits(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlING.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlING.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlING} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlING.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSetval();
  if (f !== 0) {
    writer.writeInt32(
      1,
      f
    );
  }
  f = message.getUnits();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Unit.serializeBinaryToWriter
    );
  }
};


/**
 * optional int32 setVal = 1;
 * @return {number}
 */
proto.commonmodule.ControlING.prototype.getSetval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlING} returns this
 */
proto.commonmodule.ControlING.prototype.setSetval = function(value) {
  return jspb.Message.setProto3IntField(this, 1, value);
};


/**
 * optional Unit units = 2;
 * @return {?proto.commonmodule.Unit}
 */
proto.commonmodule.ControlING.prototype.getUnits = function() {
  return /** @type{?proto.commonmodule.Unit} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Unit, 2));
};


/**
 * @param {?proto.commonmodule.Unit|undefined} value
 * @return {!proto.commonmodule.ControlING} returns this
*/
proto.commonmodule.ControlING.prototype.setUnits = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlING} returns this
 */
proto.commonmodule.ControlING.prototype.clearUnits = function() {
  return this.setUnits(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlING.prototype.hasUnits = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlISC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlISC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlISC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlISC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlISC}
 */
proto.commonmodule.ControlISC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlISC;
  return proto.commonmodule.ControlISC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlISC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlISC}
 */
proto.commonmodule.ControlISC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlISC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlISC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlISC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlISC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f !== 0) {
    writer.writeInt32(
      1,
      f
    );
  }
};


/**
 * optional int32 ctlVal = 1;
 * @return {number}
 */
proto.commonmodule.ControlISC.prototype.getCtlval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ControlISC} returns this
 */
proto.commonmodule.ControlISC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3IntField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.MessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.MessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.MessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f),
    messagetimestamp: (f = msg.getMessagetimestamp()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.MessageInfo}
 */
proto.commonmodule.MessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.MessageInfo;
  return proto.commonmodule.MessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.MessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.MessageInfo}
 */
proto.commonmodule.MessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    case 2:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setMessagetimestamp(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.MessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.MessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.MessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
  f = message.getMessagetimestamp();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.MessageInfo.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.MessageInfo} returns this
*/
proto.commonmodule.MessageInfo.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MessageInfo} returns this
 */
proto.commonmodule.MessageInfo.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MessageInfo.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Timestamp messageTimeStamp = 2;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.MessageInfo.prototype.getMessagetimestamp = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 2));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.MessageInfo} returns this
*/
proto.commonmodule.MessageInfo.prototype.setMessagetimestamp = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MessageInfo} returns this
 */
proto.commonmodule.MessageInfo.prototype.clearMessagetimestamp = function() {
  return this.setMessagetimestamp(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MessageInfo.prototype.hasMessagetimestamp = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlMessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlMessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlMessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlMessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    messageinfo: (f = msg.getMessageinfo()) && proto.commonmodule.MessageInfo.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlMessageInfo}
 */
proto.commonmodule.ControlMessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlMessageInfo;
  return proto.commonmodule.ControlMessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlMessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlMessageInfo}
 */
proto.commonmodule.ControlMessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MessageInfo;
      reader.readMessage(value,proto.commonmodule.MessageInfo.deserializeBinaryFromReader);
      msg.setMessageinfo(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlMessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlMessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlMessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlMessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MessageInfo.serializeBinaryToWriter
    );
  }
};


/**
 * optional MessageInfo messageInfo = 1;
 * @return {?proto.commonmodule.MessageInfo}
 */
proto.commonmodule.ControlMessageInfo.prototype.getMessageinfo = function() {
  return /** @type{?proto.commonmodule.MessageInfo} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.MessageInfo|undefined} value
 * @return {!proto.commonmodule.ControlMessageInfo} returns this
*/
proto.commonmodule.ControlMessageInfo.prototype.setMessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlMessageInfo} returns this
 */
proto.commonmodule.ControlMessageInfo.prototype.clearMessageinfo = function() {
  return this.setMessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlMessageInfo.prototype.hasMessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlSPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlSPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlSPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlSPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getBooleanFieldWithDefault(msg, 1, false)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlSPC}
 */
proto.commonmodule.ControlSPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlSPC;
  return proto.commonmodule.ControlSPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlSPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlSPC}
 */
proto.commonmodule.ControlSPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlSPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlSPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlSPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlSPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
};


/**
 * optional bool ctlVal = 1;
 * @return {boolean}
 */
proto.commonmodule.ControlSPC.prototype.getCtlval = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.commonmodule.ControlSPC} returns this
 */
proto.commonmodule.ControlSPC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ControlValue.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ControlValue.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ControlValue} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlValue.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f),
    modblk: (f = msg.getModblk()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    reset: (f = msg.getReset()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ControlValue}
 */
proto.commonmodule.ControlValue.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ControlValue;
  return proto.commonmodule.ControlValue.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ControlValue} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ControlValue}
 */
proto.commonmodule.ControlValue.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setModblk(value);
      break;
    case 4:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setReset(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ControlValue.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ControlValue.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ControlValue} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ControlValue.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
  f = message.getModblk();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getReset();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.ControlValue.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.ControlValue} returns this
*/
proto.commonmodule.ControlValue.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlValue} returns this
 */
proto.commonmodule.ControlValue.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlValue.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.BoolValue modBlk = 3;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ControlValue.prototype.getModblk = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 3));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ControlValue} returns this
*/
proto.commonmodule.ControlValue.prototype.setModblk = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlValue} returns this
 */
proto.commonmodule.ControlValue.prototype.clearModblk = function() {
  return this.setModblk(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlValue.prototype.hasModblk = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional google.protobuf.BoolValue reset = 4;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ControlValue.prototype.getReset = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 4));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ControlValue} returns this
*/
proto.commonmodule.ControlValue.prototype.setReset = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ControlValue} returns this
 */
proto.commonmodule.ControlValue.prototype.clearReset = function() {
  return this.setReset(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ControlValue.prototype.hasReset = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.DateTimeInterval.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.DateTimeInterval.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.DateTimeInterval} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DateTimeInterval.toObject = function(includeInstance, msg) {
  var f, obj = {
    end: (f = msg.getEnd()) && google_protobuf_wrappers_pb.Int64Value.toObject(includeInstance, f),
    start: (f = msg.getStart()) && google_protobuf_wrappers_pb.Int64Value.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.DateTimeInterval}
 */
proto.commonmodule.DateTimeInterval.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.DateTimeInterval;
  return proto.commonmodule.DateTimeInterval.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.DateTimeInterval} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.DateTimeInterval}
 */
proto.commonmodule.DateTimeInterval.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.Int64Value;
      reader.readMessage(value,google_protobuf_wrappers_pb.Int64Value.deserializeBinaryFromReader);
      msg.setEnd(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.Int64Value;
      reader.readMessage(value,google_protobuf_wrappers_pb.Int64Value.deserializeBinaryFromReader);
      msg.setStart(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.DateTimeInterval.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.DateTimeInterval.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.DateTimeInterval} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DateTimeInterval.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getEnd();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.Int64Value.serializeBinaryToWriter
    );
  }
  f = message.getStart();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.Int64Value.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.Int64Value end = 1;
 * @return {?proto.google.protobuf.Int64Value}
 */
proto.commonmodule.DateTimeInterval.prototype.getEnd = function() {
  return /** @type{?proto.google.protobuf.Int64Value} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.Int64Value, 1));
};


/**
 * @param {?proto.google.protobuf.Int64Value|undefined} value
 * @return {!proto.commonmodule.DateTimeInterval} returns this
*/
proto.commonmodule.DateTimeInterval.prototype.setEnd = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DateTimeInterval} returns this
 */
proto.commonmodule.DateTimeInterval.prototype.clearEnd = function() {
  return this.setEnd(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DateTimeInterval.prototype.hasEnd = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.Int64Value start = 2;
 * @return {?proto.google.protobuf.Int64Value}
 */
proto.commonmodule.DateTimeInterval.prototype.getStart = function() {
  return /** @type{?proto.google.protobuf.Int64Value} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.Int64Value, 2));
};


/**
 * @param {?proto.google.protobuf.Int64Value|undefined} value
 * @return {!proto.commonmodule.DateTimeInterval} returns this
*/
proto.commonmodule.DateTimeInterval.prototype.setStart = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DateTimeInterval} returns this
 */
proto.commonmodule.DateTimeInterval.prototype.clearStart = function() {
  return this.setStart(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DateTimeInterval.prototype.hasStart = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.DEL.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.DEL.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.DEL} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DEL.toObject = function(includeInstance, msg) {
  var f, obj = {
    phsab: (f = msg.getPhsab()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    phsbc: (f = msg.getPhsbc()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    phsca: (f = msg.getPhsca()) && proto.commonmodule.CMV.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.DEL}
 */
proto.commonmodule.DEL.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.DEL;
  return proto.commonmodule.DEL.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.DEL} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.DEL}
 */
proto.commonmodule.DEL.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsab(value);
      break;
    case 2:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsbc(value);
      break;
    case 3:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsca(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.DEL.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.DEL.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.DEL} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DEL.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhsab();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getPhsbc();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getPhsca();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
};


/**
 * optional CMV phsAB = 1;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.DEL.prototype.getPhsab = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 1));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.DEL} returns this
*/
proto.commonmodule.DEL.prototype.setPhsab = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DEL} returns this
 */
proto.commonmodule.DEL.prototype.clearPhsab = function() {
  return this.setPhsab(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DEL.prototype.hasPhsab = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional CMV phsBC = 2;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.DEL.prototype.getPhsbc = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 2));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.DEL} returns this
*/
proto.commonmodule.DEL.prototype.setPhsbc = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DEL} returns this
 */
proto.commonmodule.DEL.prototype.clearPhsbc = function() {
  return this.setPhsbc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DEL.prototype.hasPhsbc = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional CMV phsCA = 3;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.DEL.prototype.getPhsca = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 3));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.DEL} returns this
*/
proto.commonmodule.DEL.prototype.setPhsca = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DEL} returns this
 */
proto.commonmodule.DEL.prototype.clearPhsca = function() {
  return this.setPhsca(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DEL.prototype.hasPhsca = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseDPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseDPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseDPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseDPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.ControlDPC.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.ControlDPC.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.ControlDPC.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.ControlDPC.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseDPC}
 */
proto.commonmodule.PhaseDPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseDPC;
  return proto.commonmodule.PhaseDPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseDPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseDPC}
 */
proto.commonmodule.PhaseDPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ControlDPC;
      reader.readMessage(value,proto.commonmodule.ControlDPC.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlDPC;
      reader.readMessage(value,proto.commonmodule.ControlDPC.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlDPC;
      reader.readMessage(value,proto.commonmodule.ControlDPC.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.ControlDPC;
      reader.readMessage(value,proto.commonmodule.ControlDPC.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseDPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseDPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseDPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseDPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ControlDPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlDPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlDPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ControlDPC.serializeBinaryToWriter
    );
  }
};


/**
 * optional ControlDPC phs3 = 1;
 * @return {?proto.commonmodule.ControlDPC}
 */
proto.commonmodule.PhaseDPC.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.ControlDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlDPC, 1));
};


/**
 * @param {?proto.commonmodule.ControlDPC|undefined} value
 * @return {!proto.commonmodule.PhaseDPC} returns this
*/
proto.commonmodule.PhaseDPC.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPC} returns this
 */
proto.commonmodule.PhaseDPC.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPC.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlDPC phsA = 2;
 * @return {?proto.commonmodule.ControlDPC}
 */
proto.commonmodule.PhaseDPC.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.ControlDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlDPC, 2));
};


/**
 * @param {?proto.commonmodule.ControlDPC|undefined} value
 * @return {!proto.commonmodule.PhaseDPC} returns this
*/
proto.commonmodule.PhaseDPC.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPC} returns this
 */
proto.commonmodule.PhaseDPC.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPC.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlDPC phsB = 3;
 * @return {?proto.commonmodule.ControlDPC}
 */
proto.commonmodule.PhaseDPC.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.ControlDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlDPC, 3));
};


/**
 * @param {?proto.commonmodule.ControlDPC|undefined} value
 * @return {!proto.commonmodule.PhaseDPC} returns this
*/
proto.commonmodule.PhaseDPC.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPC} returns this
 */
proto.commonmodule.PhaseDPC.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPC.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlDPC phsC = 4;
 * @return {?proto.commonmodule.ControlDPC}
 */
proto.commonmodule.PhaseDPC.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.ControlDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlDPC, 4));
};


/**
 * @param {?proto.commonmodule.ControlDPC|undefined} value
 * @return {!proto.commonmodule.PhaseDPC} returns this
*/
proto.commonmodule.PhaseDPC.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPC} returns this
 */
proto.commonmodule.PhaseDPC.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPC.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.DiscreteControlXCBR.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.DiscreteControlXCBR} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DiscreteControlXCBR.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && proto.commonmodule.LogicalNodeForControl.toObject(includeInstance, f),
    pos: (f = msg.getPos()) && proto.commonmodule.PhaseDPC.toObject(includeInstance, f),
    protectionmode: (f = msg.getProtectionmode()) && proto.commonmodule.ControlINC.toObject(includeInstance, f),
    recloseenabled: (f = msg.getRecloseenabled()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f),
    resetprotectionpickup: (f = msg.getResetprotectionpickup()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.DiscreteControlXCBR}
 */
proto.commonmodule.DiscreteControlXCBR.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.DiscreteControlXCBR;
  return proto.commonmodule.DiscreteControlXCBR.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.DiscreteControlXCBR} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.DiscreteControlXCBR}
 */
proto.commonmodule.DiscreteControlXCBR.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNodeForControl;
      reader.readMessage(value,proto.commonmodule.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 2:
      var value = new proto.commonmodule.PhaseDPC;
      reader.readMessage(value,proto.commonmodule.PhaseDPC.deserializeBinaryFromReader);
      msg.setPos(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlINC;
      reader.readMessage(value,proto.commonmodule.ControlINC.deserializeBinaryFromReader);
      msg.setProtectionmode(value);
      break;
    case 4:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setRecloseenabled(value);
      break;
    case 5:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setResetprotectionpickup(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.DiscreteControlXCBR.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.DiscreteControlXCBR} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.DiscreteControlXCBR.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getPos();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.PhaseDPC.serializeBinaryToWriter
    );
  }
  f = message.getProtectionmode();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlINC.serializeBinaryToWriter
    );
  }
  f = message.getRecloseenabled();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getResetprotectionpickup();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
*/
proto.commonmodule.DiscreteControlXCBR.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
 */
proto.commonmodule.DiscreteControlXCBR.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional PhaseDPC Pos = 2;
 * @return {?proto.commonmodule.PhaseDPC}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.getPos = function() {
  return /** @type{?proto.commonmodule.PhaseDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.PhaseDPC, 2));
};


/**
 * @param {?proto.commonmodule.PhaseDPC|undefined} value
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
*/
proto.commonmodule.DiscreteControlXCBR.prototype.setPos = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
 */
proto.commonmodule.DiscreteControlXCBR.prototype.clearPos = function() {
  return this.setPos(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.hasPos = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlINC ProtectionMode = 3;
 * @return {?proto.commonmodule.ControlINC}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.getProtectionmode = function() {
  return /** @type{?proto.commonmodule.ControlINC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlINC, 3));
};


/**
 * @param {?proto.commonmodule.ControlINC|undefined} value
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
*/
proto.commonmodule.DiscreteControlXCBR.prototype.setProtectionmode = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
 */
proto.commonmodule.DiscreteControlXCBR.prototype.clearProtectionmode = function() {
  return this.setProtectionmode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.hasProtectionmode = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlSPC RecloseEnabled = 4;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.getRecloseenabled = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 4));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
*/
proto.commonmodule.DiscreteControlXCBR.prototype.setRecloseenabled = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
 */
proto.commonmodule.DiscreteControlXCBR.prototype.clearRecloseenabled = function() {
  return this.setRecloseenabled(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.hasRecloseenabled = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional ControlSPC ResetProtectionPickup = 5;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.getResetprotectionpickup = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 5));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
*/
proto.commonmodule.DiscreteControlXCBR.prototype.setResetprotectionpickup = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.DiscreteControlXCBR} returns this
 */
proto.commonmodule.DiscreteControlXCBR.prototype.clearResetprotectionpickup = function() {
  return this.setResetprotectionpickup(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.DiscreteControlXCBR.prototype.hasResetprotectionpickup = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.EnergyConsumer.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.EnergyConsumer.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.EnergyConsumer} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EnergyConsumer.toObject = function(includeInstance, msg) {
  var f, obj = {
    conductingequipment: (f = msg.getConductingequipment()) && proto.commonmodule.ConductingEquipment.toObject(includeInstance, f),
    operatinglimit: (f = msg.getOperatinglimit()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.EnergyConsumer}
 */
proto.commonmodule.EnergyConsumer.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.EnergyConsumer;
  return proto.commonmodule.EnergyConsumer.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.EnergyConsumer} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.EnergyConsumer}
 */
proto.commonmodule.EnergyConsumer.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ConductingEquipment;
      reader.readMessage(value,proto.commonmodule.ConductingEquipment.deserializeBinaryFromReader);
      msg.setConductingequipment(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setOperatinglimit(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.EnergyConsumer.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.EnergyConsumer.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.EnergyConsumer} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EnergyConsumer.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getConductingequipment();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ConductingEquipment.serializeBinaryToWriter
    );
  }
  f = message.getOperatinglimit();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional ConductingEquipment conductingEquipment = 1;
 * @return {?proto.commonmodule.ConductingEquipment}
 */
proto.commonmodule.EnergyConsumer.prototype.getConductingequipment = function() {
  return /** @type{?proto.commonmodule.ConductingEquipment} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ConductingEquipment, 1));
};


/**
 * @param {?proto.commonmodule.ConductingEquipment|undefined} value
 * @return {!proto.commonmodule.EnergyConsumer} returns this
*/
proto.commonmodule.EnergyConsumer.prototype.setConductingequipment = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.EnergyConsumer} returns this
 */
proto.commonmodule.EnergyConsumer.prototype.clearConductingequipment = function() {
  return this.setConductingequipment(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.EnergyConsumer.prototype.hasConductingequipment = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.StringValue operatingLimit = 2;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.EnergyConsumer.prototype.getOperatinglimit = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 2));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.EnergyConsumer} returns this
*/
proto.commonmodule.EnergyConsumer.prototype.setOperatinglimit = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.EnergyConsumer} returns this
 */
proto.commonmodule.EnergyConsumer.prototype.clearOperatinglimit = function() {
  return this.setOperatinglimit(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.EnergyConsumer.prototype.hasOperatinglimit = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_CalcMethodKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_CalcMethodKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_CalcMethodKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_CalcMethodKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_CalcMethodKind}
 */
proto.commonmodule.Optional_CalcMethodKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_CalcMethodKind;
  return proto.commonmodule.Optional_CalcMethodKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_CalcMethodKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_CalcMethodKind}
 */
proto.commonmodule.Optional_CalcMethodKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.CalcMethodKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_CalcMethodKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_CalcMethodKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_CalcMethodKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_CalcMethodKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional CalcMethodKind value = 1;
 * @return {!proto.commonmodule.CalcMethodKind}
 */
proto.commonmodule.Optional_CalcMethodKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.CalcMethodKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.CalcMethodKind} value
 * @return {!proto.commonmodule.Optional_CalcMethodKind} returns this
 */
proto.commonmodule.Optional_CalcMethodKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENG_CalcMethodKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENG_CalcMethodKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENG_CalcMethodKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_CalcMethodKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    setval: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENG_CalcMethodKind}
 */
proto.commonmodule.ENG_CalcMethodKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENG_CalcMethodKind;
  return proto.commonmodule.ENG_CalcMethodKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENG_CalcMethodKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENG_CalcMethodKind}
 */
proto.commonmodule.ENG_CalcMethodKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.CalcMethodKind} */ (reader.readEnum());
      msg.setSetval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENG_CalcMethodKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENG_CalcMethodKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENG_CalcMethodKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_CalcMethodKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSetval();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional CalcMethodKind setVal = 1;
 * @return {!proto.commonmodule.CalcMethodKind}
 */
proto.commonmodule.ENG_CalcMethodKind.prototype.getSetval = function() {
  return /** @type {!proto.commonmodule.CalcMethodKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.CalcMethodKind} value
 * @return {!proto.commonmodule.ENG_CalcMethodKind} returns this
 */
proto.commonmodule.ENG_CalcMethodKind.prototype.setSetval = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_GridConnectModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_GridConnectModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_GridConnectModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_GridConnectModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_GridConnectModeKind}
 */
proto.commonmodule.Optional_GridConnectModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_GridConnectModeKind;
  return proto.commonmodule.Optional_GridConnectModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_GridConnectModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_GridConnectModeKind}
 */
proto.commonmodule.Optional_GridConnectModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.GridConnectModeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_GridConnectModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_GridConnectModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_GridConnectModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_GridConnectModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional GridConnectModeKind value = 1;
 * @return {!proto.commonmodule.GridConnectModeKind}
 */
proto.commonmodule.Optional_GridConnectModeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.GridConnectModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.GridConnectModeKind} value
 * @return {!proto.commonmodule.Optional_GridConnectModeKind} returns this
 */
proto.commonmodule.Optional_GridConnectModeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENG_GridConnectModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENG_GridConnectModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_GridConnectModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    setval: jspb.Message.getFieldWithDefault(msg, 1, 0),
    setvalextension: (f = msg.getSetvalextension()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENG_GridConnectModeKind}
 */
proto.commonmodule.ENG_GridConnectModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENG_GridConnectModeKind;
  return proto.commonmodule.ENG_GridConnectModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENG_GridConnectModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENG_GridConnectModeKind}
 */
proto.commonmodule.ENG_GridConnectModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.GridConnectModeKind} */ (reader.readEnum());
      msg.setSetval(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setSetvalextension(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENG_GridConnectModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENG_GridConnectModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_GridConnectModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSetval();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getSetvalextension();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional GridConnectModeKind setVal = 1;
 * @return {!proto.commonmodule.GridConnectModeKind}
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.getSetval = function() {
  return /** @type {!proto.commonmodule.GridConnectModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.GridConnectModeKind} value
 * @return {!proto.commonmodule.ENG_GridConnectModeKind} returns this
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.setSetval = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional google.protobuf.StringValue setValExtension = 2;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.getSetvalextension = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 2));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.ENG_GridConnectModeKind} returns this
*/
proto.commonmodule.ENG_GridConnectModeKind.prototype.setSetvalextension = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENG_GridConnectModeKind} returns this
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.clearSetvalextension = function() {
  return this.setSetvalextension(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENG_GridConnectModeKind.prototype.hasSetvalextension = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_PFSignKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_PFSignKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_PFSignKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PFSignKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_PFSignKind}
 */
proto.commonmodule.Optional_PFSignKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_PFSignKind;
  return proto.commonmodule.Optional_PFSignKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_PFSignKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_PFSignKind}
 */
proto.commonmodule.Optional_PFSignKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.PFSignKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_PFSignKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_PFSignKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_PFSignKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_PFSignKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional PFSignKind value = 1;
 * @return {!proto.commonmodule.PFSignKind}
 */
proto.commonmodule.Optional_PFSignKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.PFSignKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.PFSignKind} value
 * @return {!proto.commonmodule.Optional_PFSignKind} returns this
 */
proto.commonmodule.Optional_PFSignKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENG_PFSignKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENG_PFSignKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENG_PFSignKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_PFSignKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    setval: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENG_PFSignKind}
 */
proto.commonmodule.ENG_PFSignKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENG_PFSignKind;
  return proto.commonmodule.ENG_PFSignKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENG_PFSignKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENG_PFSignKind}
 */
proto.commonmodule.ENG_PFSignKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.PFSignKind} */ (reader.readEnum());
      msg.setSetval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENG_PFSignKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENG_PFSignKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENG_PFSignKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENG_PFSignKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSetval();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional PFSignKind setVal = 1;
 * @return {!proto.commonmodule.PFSignKind}
 */
proto.commonmodule.ENG_PFSignKind.prototype.getSetval = function() {
  return /** @type {!proto.commonmodule.PFSignKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.PFSignKind} value
 * @return {!proto.commonmodule.ENG_PFSignKind} returns this
 */
proto.commonmodule.ENG_PFSignKind.prototype.setSetval = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_BehaviourModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_BehaviourModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_BehaviourModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_BehaviourModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_BehaviourModeKind}
 */
proto.commonmodule.Optional_BehaviourModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_BehaviourModeKind;
  return proto.commonmodule.Optional_BehaviourModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_BehaviourModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_BehaviourModeKind}
 */
proto.commonmodule.Optional_BehaviourModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.BehaviourModeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_BehaviourModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_BehaviourModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_BehaviourModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_BehaviourModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional BehaviourModeKind value = 1;
 * @return {!proto.commonmodule.BehaviourModeKind}
 */
proto.commonmodule.Optional_BehaviourModeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.BehaviourModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.BehaviourModeKind} value
 * @return {!proto.commonmodule.Optional_BehaviourModeKind} returns this
 */
proto.commonmodule.Optional_BehaviourModeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_BehaviourModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_BehaviourModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_BehaviourModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_BehaviourModeKind}
 */
proto.commonmodule.ENS_BehaviourModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_BehaviourModeKind;
  return proto.commonmodule.ENS_BehaviourModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_BehaviourModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_BehaviourModeKind}
 */
proto.commonmodule.ENS_BehaviourModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.BehaviourModeKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_BehaviourModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_BehaviourModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_BehaviourModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.ENS_BehaviourModeKind} returns this
*/
proto.commonmodule.ENS_BehaviourModeKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_BehaviourModeKind} returns this
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional BehaviourModeKind stVal = 2;
 * @return {!proto.commonmodule.BehaviourModeKind}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.BehaviourModeKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.BehaviourModeKind} value
 * @return {!proto.commonmodule.ENS_BehaviourModeKind} returns this
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.ENS_BehaviourModeKind} returns this
*/
proto.commonmodule.ENS_BehaviourModeKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_BehaviourModeKind} returns this
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_BehaviourModeKind.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_DERGeneratorStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_DERGeneratorStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_DERGeneratorStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DERGeneratorStateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_DERGeneratorStateKind}
 */
proto.commonmodule.Optional_DERGeneratorStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_DERGeneratorStateKind;
  return proto.commonmodule.Optional_DERGeneratorStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_DERGeneratorStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_DERGeneratorStateKind}
 */
proto.commonmodule.Optional_DERGeneratorStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.DERGeneratorStateKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_DERGeneratorStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_DERGeneratorStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_DERGeneratorStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DERGeneratorStateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional DERGeneratorStateKind value = 1;
 * @return {!proto.commonmodule.DERGeneratorStateKind}
 */
proto.commonmodule.Optional_DERGeneratorStateKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.DERGeneratorStateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.DERGeneratorStateKind} value
 * @return {!proto.commonmodule.Optional_DERGeneratorStateKind} returns this
 */
proto.commonmodule.Optional_DERGeneratorStateKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_DERGeneratorStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_DERGeneratorStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_DERGeneratorStateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_DERGeneratorStateKind;
  return proto.commonmodule.ENS_DERGeneratorStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_DERGeneratorStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.DERGeneratorStateKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_DERGeneratorStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_DERGeneratorStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_DERGeneratorStateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind} returns this
*/
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind} returns this
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional DERGeneratorStateKind stVal = 2;
 * @return {!proto.commonmodule.DERGeneratorStateKind}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.DERGeneratorStateKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.DERGeneratorStateKind} value
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind} returns this
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind} returns this
*/
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_DERGeneratorStateKind} returns this
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_DERGeneratorStateKind.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_DynamicTestKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_DynamicTestKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_DynamicTestKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DynamicTestKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_DynamicTestKind}
 */
proto.commonmodule.Optional_DynamicTestKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_DynamicTestKind;
  return proto.commonmodule.Optional_DynamicTestKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_DynamicTestKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_DynamicTestKind}
 */
proto.commonmodule.Optional_DynamicTestKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.DynamicTestKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_DynamicTestKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_DynamicTestKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_DynamicTestKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DynamicTestKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional DynamicTestKind value = 1;
 * @return {!proto.commonmodule.DynamicTestKind}
 */
proto.commonmodule.Optional_DynamicTestKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.DynamicTestKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.DynamicTestKind} value
 * @return {!proto.commonmodule.Optional_DynamicTestKind} returns this
 */
proto.commonmodule.Optional_DynamicTestKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_DynamicTestKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_DynamicTestKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_DynamicTestKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_DynamicTestKind}
 */
proto.commonmodule.ENS_DynamicTestKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_DynamicTestKind;
  return proto.commonmodule.ENS_DynamicTestKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_DynamicTestKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_DynamicTestKind}
 */
proto.commonmodule.ENS_DynamicTestKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.DynamicTestKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_DynamicTestKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_DynamicTestKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_DynamicTestKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.ENS_DynamicTestKind} returns this
*/
proto.commonmodule.ENS_DynamicTestKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_DynamicTestKind} returns this
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional DynamicTestKind stVal = 2;
 * @return {!proto.commonmodule.DynamicTestKind}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.DynamicTestKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.DynamicTestKind} value
 * @return {!proto.commonmodule.ENS_DynamicTestKind} returns this
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.ENS_DynamicTestKind} returns this
*/
proto.commonmodule.ENS_DynamicTestKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_DynamicTestKind} returns this
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_DynamicTestKind.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_GridConnectModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_GridConnectModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_GridConnectModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    stval: jspb.Message.getFieldWithDefault(msg, 1, 0),
    stvalextension: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_GridConnectModeKind}
 */
proto.commonmodule.ENS_GridConnectModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_GridConnectModeKind;
  return proto.commonmodule.ENS_GridConnectModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_GridConnectModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_GridConnectModeKind}
 */
proto.commonmodule.ENS_GridConnectModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.GridConnectModeKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setStvalextension(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_GridConnectModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_GridConnectModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_GridConnectModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
  f = message.getStvalextension();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional GridConnectModeKind stVal = 1;
 * @return {!proto.commonmodule.GridConnectModeKind}
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.GridConnectModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.GridConnectModeKind} value
 * @return {!proto.commonmodule.ENS_GridConnectModeKind} returns this
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * optional string stValExtension = 2;
 * @return {string}
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.getStvalextension = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.ENS_GridConnectModeKind} returns this
 */
proto.commonmodule.ENS_GridConnectModeKind.prototype.setStvalextension = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_HealthKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_HealthKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_HealthKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_HealthKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_HealthKind}
 */
proto.commonmodule.Optional_HealthKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_HealthKind;
  return proto.commonmodule.Optional_HealthKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_HealthKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_HealthKind}
 */
proto.commonmodule.Optional_HealthKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.HealthKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_HealthKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_HealthKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_HealthKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_HealthKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional HealthKind value = 1;
 * @return {!proto.commonmodule.HealthKind}
 */
proto.commonmodule.Optional_HealthKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.HealthKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.HealthKind} value
 * @return {!proto.commonmodule.Optional_HealthKind} returns this
 */
proto.commonmodule.Optional_HealthKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_HealthKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_HealthKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_HealthKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_HealthKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    d: (f = msg.getD()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_HealthKind}
 */
proto.commonmodule.ENS_HealthKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_HealthKind;
  return proto.commonmodule.ENS_HealthKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_HealthKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_HealthKind}
 */
proto.commonmodule.ENS_HealthKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setD(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.HealthKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_HealthKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_HealthKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_HealthKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_HealthKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getD();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
};


/**
 * optional google.protobuf.StringValue d = 1;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.commonmodule.ENS_HealthKind.prototype.getD = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 1));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.commonmodule.ENS_HealthKind} returns this
*/
proto.commonmodule.ENS_HealthKind.prototype.setD = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_HealthKind} returns this
 */
proto.commonmodule.ENS_HealthKind.prototype.clearD = function() {
  return this.setD(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_HealthKind.prototype.hasD = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional HealthKind stVal = 2;
 * @return {!proto.commonmodule.HealthKind}
 */
proto.commonmodule.ENS_HealthKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.HealthKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.HealthKind} value
 * @return {!proto.commonmodule.ENS_HealthKind} returns this
 */
proto.commonmodule.ENS_HealthKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_SwitchingCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_SwitchingCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_SwitchingCapabilityKind}
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_SwitchingCapabilityKind;
  return proto.commonmodule.Optional_SwitchingCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_SwitchingCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_SwitchingCapabilityKind}
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.SwitchingCapabilityKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_SwitchingCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_SwitchingCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional SwitchingCapabilityKind value = 1;
 * @return {!proto.commonmodule.SwitchingCapabilityKind}
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.SwitchingCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.SwitchingCapabilityKind} value
 * @return {!proto.commonmodule.Optional_SwitchingCapabilityKind} returns this
 */
proto.commonmodule.Optional_SwitchingCapabilityKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ENS_SwitchingCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ENS_SwitchingCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    blkena: (f = msg.getBlkena()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ENS_SwitchingCapabilityKind}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ENS_SwitchingCapabilityKind;
  return proto.commonmodule.ENS_SwitchingCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ENS_SwitchingCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ENS_SwitchingCapabilityKind}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setBlkena(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.SwitchingCapabilityKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ENS_SwitchingCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ENS_SwitchingCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getBlkena();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
};


/**
 * optional google.protobuf.BoolValue blkEna = 1;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.getBlkena = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 1));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.ENS_SwitchingCapabilityKind} returns this
*/
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.setBlkena = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ENS_SwitchingCapabilityKind} returns this
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.clearBlkena = function() {
  return this.setBlkena(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.hasBlkena = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional SwitchingCapabilityKind stVal = 2;
 * @return {!proto.commonmodule.SwitchingCapabilityKind}
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.SwitchingCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.SwitchingCapabilityKind} value
 * @return {!proto.commonmodule.ENS_SwitchingCapabilityKind} returns this
 */
proto.commonmodule.ENS_SwitchingCapabilityKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ESS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ESS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ESS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ESS.toObject = function(includeInstance, msg) {
  var f, obj = {
    conductingequipment: (f = msg.getConductingequipment()) && proto.commonmodule.ConductingEquipment.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ESS}
 */
proto.commonmodule.ESS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ESS;
  return proto.commonmodule.ESS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ESS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ESS}
 */
proto.commonmodule.ESS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ConductingEquipment;
      reader.readMessage(value,proto.commonmodule.ConductingEquipment.deserializeBinaryFromReader);
      msg.setConductingequipment(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ESS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ESS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ESS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ESS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getConductingequipment();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ConductingEquipment.serializeBinaryToWriter
    );
  }
};


/**
 * optional ConductingEquipment conductingEquipment = 1;
 * @return {?proto.commonmodule.ConductingEquipment}
 */
proto.commonmodule.ESS.prototype.getConductingequipment = function() {
  return /** @type{?proto.commonmodule.ConductingEquipment} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ConductingEquipment, 1));
};


/**
 * @param {?proto.commonmodule.ConductingEquipment|undefined} value
 * @return {!proto.commonmodule.ESS} returns this
*/
proto.commonmodule.ESS.prototype.setConductingequipment = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ESS} returns this
 */
proto.commonmodule.ESS.prototype.clearConductingequipment = function() {
  return this.setConductingequipment(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ESS.prototype.hasConductingequipment = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.EventMessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.EventMessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.EventMessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EventMessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    messageinfo: (f = msg.getMessageinfo()) && proto.commonmodule.MessageInfo.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.EventMessageInfo}
 */
proto.commonmodule.EventMessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.EventMessageInfo;
  return proto.commonmodule.EventMessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.EventMessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.EventMessageInfo}
 */
proto.commonmodule.EventMessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MessageInfo;
      reader.readMessage(value,proto.commonmodule.MessageInfo.deserializeBinaryFromReader);
      msg.setMessageinfo(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.EventMessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.EventMessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.EventMessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EventMessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MessageInfo.serializeBinaryToWriter
    );
  }
};


/**
 * optional MessageInfo messageInfo = 1;
 * @return {?proto.commonmodule.MessageInfo}
 */
proto.commonmodule.EventMessageInfo.prototype.getMessageinfo = function() {
  return /** @type{?proto.commonmodule.MessageInfo} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.MessageInfo|undefined} value
 * @return {!proto.commonmodule.EventMessageInfo} returns this
*/
proto.commonmodule.EventMessageInfo.prototype.setMessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.EventMessageInfo} returns this
 */
proto.commonmodule.EventMessageInfo.prototype.clearMessageinfo = function() {
  return this.setMessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.EventMessageInfo.prototype.hasMessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.EventValue.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.EventValue.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.EventValue} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EventValue.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f),
    modblk: (f = msg.getModblk()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.EventValue}
 */
proto.commonmodule.EventValue.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.EventValue;
  return proto.commonmodule.EventValue.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.EventValue} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.EventValue}
 */
proto.commonmodule.EventValue.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setModblk(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.EventValue.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.EventValue.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.EventValue} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.EventValue.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
  f = message.getModblk();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.EventValue.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.EventValue} returns this
*/
proto.commonmodule.EventValue.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.EventValue} returns this
 */
proto.commonmodule.EventValue.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.EventValue.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.BoolValue modBlk = 2;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.EventValue.prototype.getModblk = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 2));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.EventValue} returns this
*/
proto.commonmodule.EventValue.prototype.setModblk = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.EventValue} returns this
 */
proto.commonmodule.EventValue.prototype.clearModblk = function() {
  return this.setModblk(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.EventValue.prototype.hasModblk = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ForecastValueSource.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ForecastValueSource.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ForecastValueSource} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastValueSource.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ForecastValueSource}
 */
proto.commonmodule.ForecastValueSource.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ForecastValueSource;
  return proto.commonmodule.ForecastValueSource.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ForecastValueSource} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ForecastValueSource}
 */
proto.commonmodule.ForecastValueSource.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ForecastValueSource.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ForecastValueSource.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ForecastValueSource} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastValueSource.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.ForecastValueSource.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.ForecastValueSource} returns this
*/
proto.commonmodule.ForecastValueSource.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ForecastValueSource} returns this
 */
proto.commonmodule.ForecastValueSource.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ForecastValueSource.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ForecastIED.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ForecastIED.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ForecastIED} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastIED.toObject = function(includeInstance, msg) {
  var f, obj = {
    forecastvaluesource: (f = msg.getForecastvaluesource()) && proto.commonmodule.ForecastValueSource.toObject(includeInstance, f),
    sourceapplicationid: jspb.Message.getFieldWithDefault(msg, 2, ""),
    sourcedatetime: jspb.Message.getFieldWithDefault(msg, 3, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ForecastIED}
 */
proto.commonmodule.ForecastIED.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ForecastIED;
  return proto.commonmodule.ForecastIED.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ForecastIED} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ForecastIED}
 */
proto.commonmodule.ForecastIED.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ForecastValueSource;
      reader.readMessage(value,proto.commonmodule.ForecastValueSource.deserializeBinaryFromReader);
      msg.setForecastvaluesource(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setSourceapplicationid(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setSourcedatetime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ForecastIED.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ForecastIED.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ForecastIED} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastIED.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getForecastvaluesource();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ForecastValueSource.serializeBinaryToWriter
    );
  }
  f = message.getSourceapplicationid();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getSourcedatetime();
  if (f !== 0) {
    writer.writeInt64(
      3,
      f
    );
  }
};


/**
 * optional ForecastValueSource forecastValueSource = 1;
 * @return {?proto.commonmodule.ForecastValueSource}
 */
proto.commonmodule.ForecastIED.prototype.getForecastvaluesource = function() {
  return /** @type{?proto.commonmodule.ForecastValueSource} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ForecastValueSource, 1));
};


/**
 * @param {?proto.commonmodule.ForecastValueSource|undefined} value
 * @return {!proto.commonmodule.ForecastIED} returns this
*/
proto.commonmodule.ForecastIED.prototype.setForecastvaluesource = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ForecastIED} returns this
 */
proto.commonmodule.ForecastIED.prototype.clearForecastvaluesource = function() {
  return this.setForecastvaluesource(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ForecastIED.prototype.hasForecastvaluesource = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string sourceApplicationID = 2;
 * @return {string}
 */
proto.commonmodule.ForecastIED.prototype.getSourceapplicationid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.ForecastIED} returns this
 */
proto.commonmodule.ForecastIED.prototype.setSourceapplicationid = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional int64 sourceDateTime = 3;
 * @return {number}
 */
proto.commonmodule.ForecastIED.prototype.getSourcedatetime = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.ForecastIED} returns this
 */
proto.commonmodule.ForecastIED.prototype.setSourcedatetime = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ForecastValue.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ForecastValue.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ForecastValue} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastValue.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ForecastValue}
 */
proto.commonmodule.ForecastValue.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ForecastValue;
  return proto.commonmodule.ForecastValue.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ForecastValue} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ForecastValue}
 */
proto.commonmodule.ForecastValue.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ForecastValue.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ForecastValue.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ForecastValue} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ForecastValue.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.ForecastValue.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.ForecastValue} returns this
*/
proto.commonmodule.ForecastValue.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ForecastValue} returns this
 */
proto.commonmodule.ForecastValue.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ForecastValue.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusINS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusINS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusINS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusINS.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusINS}
 */
proto.commonmodule.StatusINS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusINS;
  return proto.commonmodule.StatusINS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusINS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusINS}
 */
proto.commonmodule.StatusINS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusINS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusINS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusINS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusINS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0) {
    writer.writeInt32(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.StatusINS.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.StatusINS} returns this
*/
proto.commonmodule.StatusINS.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusINS} returns this
 */
proto.commonmodule.StatusINS.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusINS.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional int32 stVal = 2;
 * @return {number}
 */
proto.commonmodule.StatusINS.prototype.getStval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.StatusINS} returns this
 */
proto.commonmodule.StatusINS.prototype.setStval = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.StatusINS.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.StatusINS} returns this
*/
proto.commonmodule.StatusINS.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusINS} returns this
 */
proto.commonmodule.StatusINS.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusINS.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.IntegerEventAndStatusGGIO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.IntegerEventAndStatusGGIO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.IntegerEventAndStatusGGIO.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    intin: (f = msg.getIntin()) && proto.commonmodule.StatusINS.toObject(includeInstance, f),
    phase: (f = msg.getPhase()) && proto.commonmodule.Optional_PhaseCodeKind.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.IntegerEventAndStatusGGIO;
  return proto.commonmodule.IntegerEventAndStatusGGIO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.IntegerEventAndStatusGGIO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setIntin(value);
      break;
    case 3:
      var value = new proto.commonmodule.Optional_PhaseCodeKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader);
      msg.setPhase(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.IntegerEventAndStatusGGIO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.IntegerEventAndStatusGGIO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.IntegerEventAndStatusGGIO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getIntin();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
  f = message.getPhase();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
*/
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional StatusINS IntIn = 2;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.getIntin = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 2));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
*/
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.setIntin = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.clearIntin = function() {
  return this.setIntin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.hasIntin = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Optional_PhaseCodeKind Phase = 3;
 * @return {?proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.getPhase = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseCodeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseCodeKind, 3));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseCodeKind|undefined} value
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
*/
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.setPhase = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.IntegerEventAndStatusGGIO} returns this
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.clearPhase = function() {
  return this.setPhase(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.IntegerEventAndStatusGGIO.prototype.hasPhase = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.LogicalNodeForEventAndStatus.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.LogicalNodeForEventAndStatus} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNodeForEventAndStatus.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    beh: (f = msg.getBeh()) && proto.commonmodule.ENS_BehaviourModeKind.toObject(includeInstance, f),
    eehealth: (f = msg.getEehealth()) && proto.commonmodule.ENS_HealthKind.toObject(includeInstance, f),
    hotlinetag: (f = msg.getHotlinetag()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f),
    remoteblk: (f = msg.getRemoteblk()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.LogicalNodeForEventAndStatus;
  return proto.commonmodule.LogicalNodeForEventAndStatus.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.LogicalNodeForEventAndStatus} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.ENS_BehaviourModeKind;
      reader.readMessage(value,proto.commonmodule.ENS_BehaviourModeKind.deserializeBinaryFromReader);
      msg.setBeh(value);
      break;
    case 3:
      var value = new proto.commonmodule.ENS_HealthKind;
      reader.readMessage(value,proto.commonmodule.ENS_HealthKind.deserializeBinaryFromReader);
      msg.setEehealth(value);
      break;
    case 4:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setHotlinetag(value);
      break;
    case 5:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setRemoteblk(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.LogicalNodeForEventAndStatus.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.LogicalNodeForEventAndStatus} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.LogicalNodeForEventAndStatus.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getBeh();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ENS_BehaviourModeKind.serializeBinaryToWriter
    );
  }
  f = message.getEehealth();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ENS_HealthKind.serializeBinaryToWriter
    );
  }
  f = message.getHotlinetag();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getRemoteblk();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
*/
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ENS_BehaviourModeKind Beh = 2;
 * @return {?proto.commonmodule.ENS_BehaviourModeKind}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.getBeh = function() {
  return /** @type{?proto.commonmodule.ENS_BehaviourModeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ENS_BehaviourModeKind, 2));
};


/**
 * @param {?proto.commonmodule.ENS_BehaviourModeKind|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
*/
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.setBeh = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.clearBeh = function() {
  return this.setBeh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.hasBeh = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ENS_HealthKind EEHealth = 3;
 * @return {?proto.commonmodule.ENS_HealthKind}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.getEehealth = function() {
  return /** @type{?proto.commonmodule.ENS_HealthKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ENS_HealthKind, 3));
};


/**
 * @param {?proto.commonmodule.ENS_HealthKind|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
*/
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.setEehealth = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.clearEehealth = function() {
  return this.setEehealth(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.hasEehealth = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional StatusSPS HotLineTag = 4;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.getHotlinetag = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 4));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
*/
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.setHotlinetag = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.clearHotlinetag = function() {
  return this.setHotlinetag(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.hasHotlinetag = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional StatusSPS RemoteBlk = 5;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.getRemoteblk = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 5));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
*/
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.setRemoteblk = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.LogicalNodeForEventAndStatus} returns this
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.clearRemoteblk = function() {
  return this.setRemoteblk(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.LogicalNodeForEventAndStatus.prototype.hasRemoteblk = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.MeasurementValue.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.MeasurementValue.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.MeasurementValue} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MeasurementValue.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.MeasurementValue}
 */
proto.commonmodule.MeasurementValue.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.MeasurementValue;
  return proto.commonmodule.MeasurementValue.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.MeasurementValue} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.MeasurementValue}
 */
proto.commonmodule.MeasurementValue.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.MeasurementValue.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.MeasurementValue.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.MeasurementValue} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.MeasurementValue.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.MeasurementValue.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.MeasurementValue} returns this
*/
proto.commonmodule.MeasurementValue.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.MeasurementValue} returns this
 */
proto.commonmodule.MeasurementValue.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.MeasurementValue.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Meter.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Meter.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Meter} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Meter.toObject = function(includeInstance, msg) {
  var f, obj = {
    conductingequipment: (f = msg.getConductingequipment()) && proto.commonmodule.ConductingEquipment.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Meter}
 */
proto.commonmodule.Meter.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Meter;
  return proto.commonmodule.Meter.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Meter} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Meter}
 */
proto.commonmodule.Meter.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ConductingEquipment;
      reader.readMessage(value,proto.commonmodule.ConductingEquipment.deserializeBinaryFromReader);
      msg.setConductingequipment(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Meter.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Meter.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Meter} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Meter.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getConductingequipment();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ConductingEquipment.serializeBinaryToWriter
    );
  }
};


/**
 * optional ConductingEquipment conductingEquipment = 1;
 * @return {?proto.commonmodule.ConductingEquipment}
 */
proto.commonmodule.Meter.prototype.getConductingequipment = function() {
  return /** @type{?proto.commonmodule.ConductingEquipment} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ConductingEquipment, 1));
};


/**
 * @param {?proto.commonmodule.ConductingEquipment|undefined} value
 * @return {!proto.commonmodule.Meter} returns this
*/
proto.commonmodule.Meter.prototype.setConductingequipment = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.Meter} returns this
 */
proto.commonmodule.Meter.prototype.clearConductingequipment = function() {
  return this.setConductingequipment(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.Meter.prototype.hasConductingequipment = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.OptimizationMessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.OptimizationMessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.OptimizationMessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.OptimizationMessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    messageinfo: (f = msg.getMessageinfo()) && proto.commonmodule.MessageInfo.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.OptimizationMessageInfo}
 */
proto.commonmodule.OptimizationMessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.OptimizationMessageInfo;
  return proto.commonmodule.OptimizationMessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.OptimizationMessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.OptimizationMessageInfo}
 */
proto.commonmodule.OptimizationMessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MessageInfo;
      reader.readMessage(value,proto.commonmodule.MessageInfo.deserializeBinaryFromReader);
      msg.setMessageinfo(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.OptimizationMessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.OptimizationMessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.OptimizationMessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.OptimizationMessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MessageInfo.serializeBinaryToWriter
    );
  }
};


/**
 * optional MessageInfo messageInfo = 1;
 * @return {?proto.commonmodule.MessageInfo}
 */
proto.commonmodule.OptimizationMessageInfo.prototype.getMessageinfo = function() {
  return /** @type{?proto.commonmodule.MessageInfo} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.MessageInfo|undefined} value
 * @return {!proto.commonmodule.OptimizationMessageInfo} returns this
*/
proto.commonmodule.OptimizationMessageInfo.prototype.setMessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.OptimizationMessageInfo} returns this
 */
proto.commonmodule.OptimizationMessageInfo.prototype.clearMessageinfo = function() {
  return this.setMessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.OptimizationMessageInfo.prototype.hasMessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseAPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseAPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseAPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseAPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.ControlAPC.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.ControlAPC.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.ControlAPC.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.ControlAPC.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseAPC}
 */
proto.commonmodule.PhaseAPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseAPC;
  return proto.commonmodule.PhaseAPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseAPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseAPC}
 */
proto.commonmodule.PhaseAPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ControlAPC;
      reader.readMessage(value,proto.commonmodule.ControlAPC.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlAPC;
      reader.readMessage(value,proto.commonmodule.ControlAPC.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlAPC;
      reader.readMessage(value,proto.commonmodule.ControlAPC.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.ControlAPC;
      reader.readMessage(value,proto.commonmodule.ControlAPC.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseAPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseAPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseAPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseAPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ControlAPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlAPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlAPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ControlAPC.serializeBinaryToWriter
    );
  }
};


/**
 * optional ControlAPC phs3 = 1;
 * @return {?proto.commonmodule.ControlAPC}
 */
proto.commonmodule.PhaseAPC.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.ControlAPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlAPC, 1));
};


/**
 * @param {?proto.commonmodule.ControlAPC|undefined} value
 * @return {!proto.commonmodule.PhaseAPC} returns this
*/
proto.commonmodule.PhaseAPC.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseAPC} returns this
 */
proto.commonmodule.PhaseAPC.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseAPC.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlAPC phsA = 2;
 * @return {?proto.commonmodule.ControlAPC}
 */
proto.commonmodule.PhaseAPC.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.ControlAPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlAPC, 2));
};


/**
 * @param {?proto.commonmodule.ControlAPC|undefined} value
 * @return {!proto.commonmodule.PhaseAPC} returns this
*/
proto.commonmodule.PhaseAPC.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseAPC} returns this
 */
proto.commonmodule.PhaseAPC.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseAPC.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlAPC phsB = 3;
 * @return {?proto.commonmodule.ControlAPC}
 */
proto.commonmodule.PhaseAPC.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.ControlAPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlAPC, 3));
};


/**
 * @param {?proto.commonmodule.ControlAPC|undefined} value
 * @return {!proto.commonmodule.PhaseAPC} returns this
*/
proto.commonmodule.PhaseAPC.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseAPC} returns this
 */
proto.commonmodule.PhaseAPC.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseAPC.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlAPC phsC = 4;
 * @return {?proto.commonmodule.ControlAPC}
 */
proto.commonmodule.PhaseAPC.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.ControlAPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlAPC, 4));
};


/**
 * @param {?proto.commonmodule.ControlAPC|undefined} value
 * @return {!proto.commonmodule.PhaseAPC} returns this
*/
proto.commonmodule.PhaseAPC.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseAPC} returns this
 */
proto.commonmodule.PhaseAPC.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseAPC.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_DbPosKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_DbPosKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_DbPosKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DbPosKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_DbPosKind}
 */
proto.commonmodule.Optional_DbPosKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_DbPosKind;
  return proto.commonmodule.Optional_DbPosKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_DbPosKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_DbPosKind}
 */
proto.commonmodule.Optional_DbPosKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.DbPosKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_DbPosKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_DbPosKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_DbPosKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DbPosKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional DbPosKind value = 1;
 * @return {!proto.commonmodule.DbPosKind}
 */
proto.commonmodule.Optional_DbPosKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.DbPosKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.DbPosKind} value
 * @return {!proto.commonmodule.Optional_DbPosKind} returns this
 */
proto.commonmodule.Optional_DbPosKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusDPS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusDPS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusDPS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusDPS.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusDPS}
 */
proto.commonmodule.StatusDPS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusDPS;
  return proto.commonmodule.StatusDPS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusDPS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusDPS}
 */
proto.commonmodule.StatusDPS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.commonmodule.DbPosKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusDPS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusDPS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusDPS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusDPS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0.0) {
    writer.writeEnum(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.StatusDPS.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.StatusDPS} returns this
*/
proto.commonmodule.StatusDPS.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusDPS} returns this
 */
proto.commonmodule.StatusDPS.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusDPS.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional DbPosKind stVal = 2;
 * @return {!proto.commonmodule.DbPosKind}
 */
proto.commonmodule.StatusDPS.prototype.getStval = function() {
  return /** @type {!proto.commonmodule.DbPosKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.commonmodule.DbPosKind} value
 * @return {!proto.commonmodule.StatusDPS} returns this
 */
proto.commonmodule.StatusDPS.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.StatusDPS.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.StatusDPS} returns this
*/
proto.commonmodule.StatusDPS.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusDPS} returns this
 */
proto.commonmodule.StatusDPS.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusDPS.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseDPS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseDPS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseDPS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseDPS.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.StatusDPS.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.StatusDPS.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.StatusDPS.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.StatusDPS.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseDPS}
 */
proto.commonmodule.PhaseDPS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseDPS;
  return proto.commonmodule.PhaseDPS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseDPS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseDPS}
 */
proto.commonmodule.PhaseDPS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.StatusDPS;
      reader.readMessage(value,proto.commonmodule.StatusDPS.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.StatusDPS;
      reader.readMessage(value,proto.commonmodule.StatusDPS.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.StatusDPS;
      reader.readMessage(value,proto.commonmodule.StatusDPS.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.StatusDPS;
      reader.readMessage(value,proto.commonmodule.StatusDPS.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseDPS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseDPS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseDPS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseDPS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.StatusDPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.StatusDPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.StatusDPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.StatusDPS.serializeBinaryToWriter
    );
  }
};


/**
 * optional StatusDPS phs3 = 1;
 * @return {?proto.commonmodule.StatusDPS}
 */
proto.commonmodule.PhaseDPS.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.StatusDPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusDPS, 1));
};


/**
 * @param {?proto.commonmodule.StatusDPS|undefined} value
 * @return {!proto.commonmodule.PhaseDPS} returns this
*/
proto.commonmodule.PhaseDPS.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPS} returns this
 */
proto.commonmodule.PhaseDPS.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPS.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional StatusDPS phsA = 2;
 * @return {?proto.commonmodule.StatusDPS}
 */
proto.commonmodule.PhaseDPS.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.StatusDPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusDPS, 2));
};


/**
 * @param {?proto.commonmodule.StatusDPS|undefined} value
 * @return {!proto.commonmodule.PhaseDPS} returns this
*/
proto.commonmodule.PhaseDPS.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPS} returns this
 */
proto.commonmodule.PhaseDPS.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPS.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional StatusDPS phsB = 3;
 * @return {?proto.commonmodule.StatusDPS}
 */
proto.commonmodule.PhaseDPS.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.StatusDPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusDPS, 3));
};


/**
 * @param {?proto.commonmodule.StatusDPS|undefined} value
 * @return {!proto.commonmodule.PhaseDPS} returns this
*/
proto.commonmodule.PhaseDPS.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPS} returns this
 */
proto.commonmodule.PhaseDPS.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPS.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional StatusDPS phsC = 4;
 * @return {?proto.commonmodule.StatusDPS}
 */
proto.commonmodule.PhaseDPS.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.StatusDPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusDPS, 4));
};


/**
 * @param {?proto.commonmodule.StatusDPS|undefined} value
 * @return {!proto.commonmodule.PhaseDPS} returns this
*/
proto.commonmodule.PhaseDPS.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseDPS} returns this
 */
proto.commonmodule.PhaseDPS.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseDPS.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseINS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseINS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseINS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseINS.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.StatusINS.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.StatusINS.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.StatusINS.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.StatusINS.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseINS}
 */
proto.commonmodule.PhaseINS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseINS;
  return proto.commonmodule.PhaseINS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseINS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseINS}
 */
proto.commonmodule.PhaseINS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseINS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseINS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseINS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseINS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
};


/**
 * optional StatusINS phs3 = 1;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.PhaseINS.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 1));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.PhaseINS} returns this
*/
proto.commonmodule.PhaseINS.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseINS} returns this
 */
proto.commonmodule.PhaseINS.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseINS.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional StatusINS phsA = 2;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.PhaseINS.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 2));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.PhaseINS} returns this
*/
proto.commonmodule.PhaseINS.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseINS} returns this
 */
proto.commonmodule.PhaseINS.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseINS.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional StatusINS phsB = 3;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.PhaseINS.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 3));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.PhaseINS} returns this
*/
proto.commonmodule.PhaseINS.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseINS} returns this
 */
proto.commonmodule.PhaseINS.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseINS.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional StatusINS phsC = 4;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.PhaseINS.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 4));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.PhaseINS} returns this
*/
proto.commonmodule.PhaseINS.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseINS} returns this
 */
proto.commonmodule.PhaseINS.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseINS.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseISC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseISC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseISC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseISC.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.ControlISC.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.ControlISC.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.ControlISC.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.ControlISC.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseISC}
 */
proto.commonmodule.PhaseISC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseISC;
  return proto.commonmodule.PhaseISC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseISC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseISC}
 */
proto.commonmodule.PhaseISC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ControlISC;
      reader.readMessage(value,proto.commonmodule.ControlISC.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlISC;
      reader.readMessage(value,proto.commonmodule.ControlISC.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlISC;
      reader.readMessage(value,proto.commonmodule.ControlISC.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.ControlISC;
      reader.readMessage(value,proto.commonmodule.ControlISC.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseISC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseISC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseISC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseISC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ControlISC.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlISC.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlISC.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ControlISC.serializeBinaryToWriter
    );
  }
};


/**
 * optional ControlISC phs3 = 1;
 * @return {?proto.commonmodule.ControlISC}
 */
proto.commonmodule.PhaseISC.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.ControlISC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlISC, 1));
};


/**
 * @param {?proto.commonmodule.ControlISC|undefined} value
 * @return {!proto.commonmodule.PhaseISC} returns this
*/
proto.commonmodule.PhaseISC.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseISC} returns this
 */
proto.commonmodule.PhaseISC.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseISC.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlISC phsA = 2;
 * @return {?proto.commonmodule.ControlISC}
 */
proto.commonmodule.PhaseISC.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.ControlISC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlISC, 2));
};


/**
 * @param {?proto.commonmodule.ControlISC|undefined} value
 * @return {!proto.commonmodule.PhaseISC} returns this
*/
proto.commonmodule.PhaseISC.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseISC} returns this
 */
proto.commonmodule.PhaseISC.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseISC.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlISC phsB = 3;
 * @return {?proto.commonmodule.ControlISC}
 */
proto.commonmodule.PhaseISC.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.ControlISC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlISC, 3));
};


/**
 * @param {?proto.commonmodule.ControlISC|undefined} value
 * @return {!proto.commonmodule.PhaseISC} returns this
*/
proto.commonmodule.PhaseISC.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseISC} returns this
 */
proto.commonmodule.PhaseISC.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseISC.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlISC phsC = 4;
 * @return {?proto.commonmodule.ControlISC}
 */
proto.commonmodule.PhaseISC.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.ControlISC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlISC, 4));
};


/**
 * @param {?proto.commonmodule.ControlISC|undefined} value
 * @return {!proto.commonmodule.PhaseISC} returns this
*/
proto.commonmodule.PhaseISC.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseISC} returns this
 */
proto.commonmodule.PhaseISC.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseISC.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ReadingMMTN.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ReadingMMTN.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ReadingMMTN} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMTN.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    dmdvah: (f = msg.getDmdvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    dmdvarh: (f = msg.getDmdvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    dmdwh: (f = msg.getDmdwh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supvah: (f = msg.getSupvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supvarh: (f = msg.getSupvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supwh: (f = msg.getSupwh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totvah: (f = msg.getTotvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totvarh: (f = msg.getTotvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totwh: (f = msg.getTotwh()) && proto.commonmodule.BCR.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.ReadingMMTN.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ReadingMMTN;
  return proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ReadingMMTN} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdvah(value);
      break;
    case 3:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdvarh(value);
      break;
    case 4:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdwh(value);
      break;
    case 5:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupvah(value);
      break;
    case 6:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupvarh(value);
      break;
    case 7:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupwh(value);
      break;
    case 8:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotvah(value);
      break;
    case 9:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotvarh(value);
      break;
    case 10:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotwh(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ReadingMMTN.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ReadingMMTN.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ReadingMMTN} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMTN.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getDmdvah();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getDmdvarh();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getDmdwh();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupvah();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupvarh();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupwh();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotvah();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotvarh();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotwh();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.ReadingMMTN.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional BCR DmdVAh = 2;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getDmdvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 2));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setDmdvah = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearDmdvah = function() {
  return this.setDmdvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasDmdvah = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional BCR DmdVArh = 3;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getDmdvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 3));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setDmdvarh = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearDmdvarh = function() {
  return this.setDmdvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasDmdvarh = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional BCR DmdWh = 4;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getDmdwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 4));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setDmdwh = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearDmdwh = function() {
  return this.setDmdwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasDmdwh = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional BCR SupVAh = 5;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getSupvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 5));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setSupvah = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearSupvah = function() {
  return this.setSupvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasSupvah = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional BCR SupVArh = 6;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getSupvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 6));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setSupvarh = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearSupvarh = function() {
  return this.setSupvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasSupvarh = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional BCR SupWh = 7;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getSupwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 7));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setSupwh = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearSupwh = function() {
  return this.setSupwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasSupwh = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional BCR TotVAh = 8;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getTotvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 8));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setTotvah = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearTotvah = function() {
  return this.setTotvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasTotvah = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional BCR TotVArh = 9;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getTotvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 9));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setTotvarh = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearTotvarh = function() {
  return this.setTotvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasTotvarh = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional BCR TotWh = 10;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTN.prototype.getTotwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 10));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTN} returns this
*/
proto.commonmodule.ReadingMMTN.prototype.setTotwh = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTN} returns this
 */
proto.commonmodule.ReadingMMTN.prototype.clearTotwh = function() {
  return this.setTotwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTN.prototype.hasTotwh = function() {
  return jspb.Message.getField(this, 10) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseMMTN.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseMMTN.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseMMTN} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseMMTN.toObject = function(includeInstance, msg) {
  var f, obj = {
    phsa: (f = msg.getPhsa()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f),
    phsab: (f = msg.getPhsab()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f),
    phsbc: (f = msg.getPhsbc()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f),
    phsca: (f = msg.getPhsca()) && proto.commonmodule.ReadingMMTN.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseMMTN}
 */
proto.commonmodule.PhaseMMTN.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseMMTN;
  return proto.commonmodule.PhaseMMTN.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseMMTN} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseMMTN}
 */
proto.commonmodule.PhaseMMTN.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 2:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsab(value);
      break;
    case 3:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsbc(value);
      break;
    case 5:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    case 6:
      var value = new proto.commonmodule.ReadingMMTN;
      reader.readMessage(value,proto.commonmodule.ReadingMMTN.deserializeBinaryFromReader);
      msg.setPhsca(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseMMTN.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseMMTN.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseMMTN} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseMMTN.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
  f = message.getPhsab();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
  f = message.getPhsbc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
  f = message.getPhsca();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.commonmodule.ReadingMMTN.serializeBinaryToWriter
    );
  }
};


/**
 * optional ReadingMMTN phsA = 1;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 1));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ReadingMMTN phsAB = 2;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsab = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 2));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsab = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsab = function() {
  return this.setPhsab(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsab = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ReadingMMTN phsB = 3;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 3));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ReadingMMTN phsBC = 4;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsbc = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 4));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsbc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsbc = function() {
  return this.setPhsbc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsbc = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional ReadingMMTN phsC = 5;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 5));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional ReadingMMTN phsCA = 6;
 * @return {?proto.commonmodule.ReadingMMTN}
 */
proto.commonmodule.PhaseMMTN.prototype.getPhsca = function() {
  return /** @type{?proto.commonmodule.ReadingMMTN} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ReadingMMTN, 6));
};


/**
 * @param {?proto.commonmodule.ReadingMMTN|undefined} value
 * @return {!proto.commonmodule.PhaseMMTN} returns this
*/
proto.commonmodule.PhaseMMTN.prototype.setPhsca = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseMMTN} returns this
 */
proto.commonmodule.PhaseMMTN.prototype.clearPhsca = function() {
  return this.setPhsca(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseMMTN.prototype.hasPhsca = function() {
  return jspb.Message.getField(this, 6) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_RecloseActionKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_RecloseActionKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_RecloseActionKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_RecloseActionKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.Optional_RecloseActionKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_RecloseActionKind;
  return proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_RecloseActionKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.RecloseActionKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_RecloseActionKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_RecloseActionKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional RecloseActionKind value = 1;
 * @return {!proto.commonmodule.RecloseActionKind}
 */
proto.commonmodule.Optional_RecloseActionKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.RecloseActionKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.RecloseActionKind} value
 * @return {!proto.commonmodule.Optional_RecloseActionKind} returns this
 */
proto.commonmodule.Optional_RecloseActionKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseRecloseAction.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseRecloseAction.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseRecloseAction} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseRecloseAction.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.Optional_RecloseActionKind.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.Optional_RecloseActionKind.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.Optional_RecloseActionKind.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.Optional_RecloseActionKind.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseRecloseAction}
 */
proto.commonmodule.PhaseRecloseAction.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseRecloseAction;
  return proto.commonmodule.PhaseRecloseAction.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseRecloseAction} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseRecloseAction}
 */
proto.commonmodule.PhaseRecloseAction.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Optional_RecloseActionKind;
      reader.readMessage(value,proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.Optional_RecloseActionKind;
      reader.readMessage(value,proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.Optional_RecloseActionKind;
      reader.readMessage(value,proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.Optional_RecloseActionKind;
      reader.readMessage(value,proto.commonmodule.Optional_RecloseActionKind.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseRecloseAction.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseRecloseAction.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseRecloseAction} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseRecloseAction.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.Optional_RecloseActionKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional Optional_RecloseActionKind phs3 = 1;
 * @return {?proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.PhaseRecloseAction.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.Optional_RecloseActionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_RecloseActionKind, 1));
};


/**
 * @param {?proto.commonmodule.Optional_RecloseActionKind|undefined} value
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
*/
proto.commonmodule.PhaseRecloseAction.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
 */
proto.commonmodule.PhaseRecloseAction.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseRecloseAction.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Optional_RecloseActionKind phsA = 2;
 * @return {?proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.PhaseRecloseAction.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.Optional_RecloseActionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_RecloseActionKind, 2));
};


/**
 * @param {?proto.commonmodule.Optional_RecloseActionKind|undefined} value
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
*/
proto.commonmodule.PhaseRecloseAction.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
 */
proto.commonmodule.PhaseRecloseAction.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseRecloseAction.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional Optional_RecloseActionKind phsB = 3;
 * @return {?proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.PhaseRecloseAction.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.Optional_RecloseActionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_RecloseActionKind, 3));
};


/**
 * @param {?proto.commonmodule.Optional_RecloseActionKind|undefined} value
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
*/
proto.commonmodule.PhaseRecloseAction.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
 */
proto.commonmodule.PhaseRecloseAction.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseRecloseAction.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional Optional_RecloseActionKind phsC = 4;
 * @return {?proto.commonmodule.Optional_RecloseActionKind}
 */
proto.commonmodule.PhaseRecloseAction.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.Optional_RecloseActionKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_RecloseActionKind, 4));
};


/**
 * @param {?proto.commonmodule.Optional_RecloseActionKind|undefined} value
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
*/
proto.commonmodule.PhaseRecloseAction.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseRecloseAction} returns this
 */
proto.commonmodule.PhaseRecloseAction.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseRecloseAction.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseSPC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseSPC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseSPC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseSPC.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.ControlSPC.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseSPC}
 */
proto.commonmodule.PhaseSPC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseSPC;
  return proto.commonmodule.PhaseSPC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseSPC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseSPC}
 */
proto.commonmodule.PhaseSPC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.ControlSPC;
      reader.readMessage(value,proto.commonmodule.ControlSPC.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseSPC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseSPC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseSPC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseSPC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ControlSPC.serializeBinaryToWriter
    );
  }
};


/**
 * optional ControlSPC phs3 = 1;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.PhaseSPC.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 1));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.PhaseSPC} returns this
*/
proto.commonmodule.PhaseSPC.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPC} returns this
 */
proto.commonmodule.PhaseSPC.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPC.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlSPC phsA = 2;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.PhaseSPC.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 2));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.PhaseSPC} returns this
*/
proto.commonmodule.PhaseSPC.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPC} returns this
 */
proto.commonmodule.PhaseSPC.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPC.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlSPC phsB = 3;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.PhaseSPC.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 3));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.PhaseSPC} returns this
*/
proto.commonmodule.PhaseSPC.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPC} returns this
 */
proto.commonmodule.PhaseSPC.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPC.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlSPC phsC = 4;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.commonmodule.PhaseSPC.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlSPC, 4));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.commonmodule.PhaseSPC} returns this
*/
proto.commonmodule.PhaseSPC.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPC} returns this
 */
proto.commonmodule.PhaseSPC.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPC.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PhaseSPS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PhaseSPS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PhaseSPS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseSPS.toObject = function(includeInstance, msg) {
  var f, obj = {
    phs3: (f = msg.getPhs3()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.StatusSPS.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PhaseSPS}
 */
proto.commonmodule.PhaseSPS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PhaseSPS;
  return proto.commonmodule.PhaseSPS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PhaseSPS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PhaseSPS}
 */
proto.commonmodule.PhaseSPS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setPhs3(value);
      break;
    case 2:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.StatusSPS;
      reader.readMessage(value,proto.commonmodule.StatusSPS.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PhaseSPS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PhaseSPS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PhaseSPS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PhaseSPS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPhs3();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.StatusSPS.serializeBinaryToWriter
    );
  }
};


/**
 * optional StatusSPS phs3 = 1;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.PhaseSPS.prototype.getPhs3 = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 1));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.PhaseSPS} returns this
*/
proto.commonmodule.PhaseSPS.prototype.setPhs3 = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPS} returns this
 */
proto.commonmodule.PhaseSPS.prototype.clearPhs3 = function() {
  return this.setPhs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPS.prototype.hasPhs3 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional StatusSPS phsA = 2;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.PhaseSPS.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 2));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.PhaseSPS} returns this
*/
proto.commonmodule.PhaseSPS.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPS} returns this
 */
proto.commonmodule.PhaseSPS.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPS.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional StatusSPS phsB = 3;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.PhaseSPS.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 3));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.PhaseSPS} returns this
*/
proto.commonmodule.PhaseSPS.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPS} returns this
 */
proto.commonmodule.PhaseSPS.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPS.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional StatusSPS phsC = 4;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.commonmodule.PhaseSPS.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusSPS, 4));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.commonmodule.PhaseSPS} returns this
*/
proto.commonmodule.PhaseSPS.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PhaseSPS} returns this
 */
proto.commonmodule.PhaseSPS.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PhaseSPS.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.PMG.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.PMG.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.PMG} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PMG.toObject = function(includeInstance, msg) {
  var f, obj = {
    net: (f = msg.getNet()) && proto.commonmodule.MV.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.MV.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.MV.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.MV.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.PMG}
 */
proto.commonmodule.PMG.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.PMG;
  return proto.commonmodule.PMG.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.PMG} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.PMG}
 */
proto.commonmodule.PMG.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setNet(value);
      break;
    case 2:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 3:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 4:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.PMG.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.PMG.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.PMG} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.PMG.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNet();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
};


/**
 * optional MV net = 1;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.PMG.prototype.getNet = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 1));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.PMG} returns this
*/
proto.commonmodule.PMG.prototype.setNet = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PMG} returns this
 */
proto.commonmodule.PMG.prototype.clearNet = function() {
  return this.setNet(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PMG.prototype.hasNet = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional MV phsA = 2;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.PMG.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 2));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.PMG} returns this
*/
proto.commonmodule.PMG.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PMG} returns this
 */
proto.commonmodule.PMG.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PMG.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional MV phsB = 3;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.PMG.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 3));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.PMG} returns this
*/
proto.commonmodule.PMG.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PMG} returns this
 */
proto.commonmodule.PMG.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PMG.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional MV phsC = 4;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.PMG.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 4));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.PMG} returns this
*/
proto.commonmodule.PMG.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.PMG} returns this
 */
proto.commonmodule.PMG.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.PMG.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.RampRate.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.RampRate.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.RampRate} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.RampRate.toObject = function(includeInstance, msg) {
  var f, obj = {
    negativereactivepowerkvarpermin: (f = msg.getNegativereactivepowerkvarpermin()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f),
    negativerealpowerkwpermin: (f = msg.getNegativerealpowerkwpermin()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f),
    positivereactivepowerkvarpermin: (f = msg.getPositivereactivepowerkvarpermin()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f),
    positiverealpowerkwpermin: (f = msg.getPositiverealpowerkwpermin()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.RampRate}
 */
proto.commonmodule.RampRate.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.RampRate;
  return proto.commonmodule.RampRate.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.RampRate} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.RampRate}
 */
proto.commonmodule.RampRate.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setNegativereactivepowerkvarpermin(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setNegativerealpowerkwpermin(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setPositivereactivepowerkvarpermin(value);
      break;
    case 4:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setPositiverealpowerkwpermin(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.RampRate.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.RampRate.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.RampRate} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.RampRate.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNegativereactivepowerkvarpermin();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
  f = message.getNegativerealpowerkwpermin();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
  f = message.getPositivereactivepowerkvarpermin();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
  f = message.getPositiverealpowerkwpermin();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.FloatValue negativeReactivePowerKVArPerMin = 1;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.commonmodule.RampRate.prototype.getNegativereactivepowerkvarpermin = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 1));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.commonmodule.RampRate} returns this
*/
proto.commonmodule.RampRate.prototype.setNegativereactivepowerkvarpermin = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.RampRate} returns this
 */
proto.commonmodule.RampRate.prototype.clearNegativereactivepowerkvarpermin = function() {
  return this.setNegativereactivepowerkvarpermin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.RampRate.prototype.hasNegativereactivepowerkvarpermin = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.FloatValue negativeRealPowerKWPerMin = 2;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.commonmodule.RampRate.prototype.getNegativerealpowerkwpermin = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 2));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.commonmodule.RampRate} returns this
*/
proto.commonmodule.RampRate.prototype.setNegativerealpowerkwpermin = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.RampRate} returns this
 */
proto.commonmodule.RampRate.prototype.clearNegativerealpowerkwpermin = function() {
  return this.setNegativerealpowerkwpermin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.RampRate.prototype.hasNegativerealpowerkwpermin = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.FloatValue positiveReactivePowerKVArPerMin = 3;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.commonmodule.RampRate.prototype.getPositivereactivepowerkvarpermin = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 3));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.commonmodule.RampRate} returns this
*/
proto.commonmodule.RampRate.prototype.setPositivereactivepowerkvarpermin = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.RampRate} returns this
 */
proto.commonmodule.RampRate.prototype.clearPositivereactivepowerkvarpermin = function() {
  return this.setPositivereactivepowerkvarpermin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.RampRate.prototype.hasPositivereactivepowerkvarpermin = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional google.protobuf.FloatValue positiveRealPowerKWPerMin = 4;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.commonmodule.RampRate.prototype.getPositiverealpowerkwpermin = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 4));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.commonmodule.RampRate} returns this
*/
proto.commonmodule.RampRate.prototype.setPositiverealpowerkwpermin = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.RampRate} returns this
 */
proto.commonmodule.RampRate.prototype.clearPositiverealpowerkwpermin = function() {
  return this.setPositiverealpowerkwpermin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.RampRate.prototype.hasPositiverealpowerkwpermin = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ReadingMessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ReadingMessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ReadingMessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    messageinfo: (f = msg.getMessageinfo()) && proto.commonmodule.MessageInfo.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ReadingMessageInfo}
 */
proto.commonmodule.ReadingMessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ReadingMessageInfo;
  return proto.commonmodule.ReadingMessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ReadingMessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ReadingMessageInfo}
 */
proto.commonmodule.ReadingMessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MessageInfo;
      reader.readMessage(value,proto.commonmodule.MessageInfo.deserializeBinaryFromReader);
      msg.setMessageinfo(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ReadingMessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ReadingMessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ReadingMessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MessageInfo.serializeBinaryToWriter
    );
  }
};


/**
 * optional MessageInfo messageInfo = 1;
 * @return {?proto.commonmodule.MessageInfo}
 */
proto.commonmodule.ReadingMessageInfo.prototype.getMessageinfo = function() {
  return /** @type{?proto.commonmodule.MessageInfo} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.MessageInfo|undefined} value
 * @return {!proto.commonmodule.ReadingMessageInfo} returns this
*/
proto.commonmodule.ReadingMessageInfo.prototype.setMessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMessageInfo} returns this
 */
proto.commonmodule.ReadingMessageInfo.prototype.clearMessageinfo = function() {
  return this.setMessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMessageInfo.prototype.hasMessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ReadingMMTR.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ReadingMMTR.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ReadingMMTR} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMTR.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    dmdvah: (f = msg.getDmdvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    dmdvarh: (f = msg.getDmdvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    dmdwh: (f = msg.getDmdwh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supvah: (f = msg.getSupvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supvarh: (f = msg.getSupvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    supwh: (f = msg.getSupwh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totvah: (f = msg.getTotvah()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totvarh: (f = msg.getTotvarh()) && proto.commonmodule.BCR.toObject(includeInstance, f),
    totwh: (f = msg.getTotwh()) && proto.commonmodule.BCR.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ReadingMMTR}
 */
proto.commonmodule.ReadingMMTR.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ReadingMMTR;
  return proto.commonmodule.ReadingMMTR.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ReadingMMTR} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ReadingMMTR}
 */
proto.commonmodule.ReadingMMTR.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdvah(value);
      break;
    case 3:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdvarh(value);
      break;
    case 4:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setDmdwh(value);
      break;
    case 5:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupvah(value);
      break;
    case 6:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupvarh(value);
      break;
    case 7:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setSupwh(value);
      break;
    case 8:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotvah(value);
      break;
    case 9:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotvarh(value);
      break;
    case 10:
      var value = new proto.commonmodule.BCR;
      reader.readMessage(value,proto.commonmodule.BCR.deserializeBinaryFromReader);
      msg.setTotwh(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ReadingMMTR.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ReadingMMTR.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ReadingMMTR} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMTR.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getDmdvah();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getDmdvarh();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getDmdwh();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupvah();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupvarh();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getSupwh();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotvah();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotvarh();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
  f = message.getTotwh();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.commonmodule.BCR.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.ReadingMMTR.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional BCR DmdVAh = 2;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getDmdvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 2));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setDmdvah = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearDmdvah = function() {
  return this.setDmdvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasDmdvah = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional BCR DmdVArh = 3;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getDmdvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 3));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setDmdvarh = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearDmdvarh = function() {
  return this.setDmdvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasDmdvarh = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional BCR DmdWh = 4;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getDmdwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 4));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setDmdwh = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearDmdwh = function() {
  return this.setDmdwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasDmdwh = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional BCR SupVAh = 5;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getSupvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 5));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setSupvah = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearSupvah = function() {
  return this.setSupvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasSupvah = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional BCR SupVArh = 6;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getSupvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 6));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setSupvarh = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearSupvarh = function() {
  return this.setSupvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasSupvarh = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional BCR SupWh = 7;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getSupwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 7));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setSupwh = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearSupwh = function() {
  return this.setSupwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasSupwh = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional BCR TotVAh = 8;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getTotvah = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 8));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setTotvah = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearTotvah = function() {
  return this.setTotvah(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasTotvah = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional BCR TotVArh = 9;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getTotvarh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 9));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setTotvarh = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearTotvarh = function() {
  return this.setTotvarh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasTotvarh = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional BCR TotWh = 10;
 * @return {?proto.commonmodule.BCR}
 */
proto.commonmodule.ReadingMMTR.prototype.getTotwh = function() {
  return /** @type{?proto.commonmodule.BCR} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.BCR, 10));
};


/**
 * @param {?proto.commonmodule.BCR|undefined} value
 * @return {!proto.commonmodule.ReadingMMTR} returns this
*/
proto.commonmodule.ReadingMMTR.prototype.setTotwh = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMTR} returns this
 */
proto.commonmodule.ReadingMMTR.prototype.clearTotwh = function() {
  return this.setTotwh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMTR.prototype.hasTotwh = function() {
  return jspb.Message.getField(this, 10) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.WYE.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.WYE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.WYE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.WYE.toObject = function(includeInstance, msg) {
  var f, obj = {
    net: (f = msg.getNet()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    neut: (f = msg.getNeut()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    phsa: (f = msg.getPhsa()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    phsb: (f = msg.getPhsb()) && proto.commonmodule.CMV.toObject(includeInstance, f),
    phsc: (f = msg.getPhsc()) && proto.commonmodule.CMV.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.WYE}
 */
proto.commonmodule.WYE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.WYE;
  return proto.commonmodule.WYE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.WYE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.WYE}
 */
proto.commonmodule.WYE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setNet(value);
      break;
    case 2:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setNeut(value);
      break;
    case 3:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsa(value);
      break;
    case 4:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsb(value);
      break;
    case 5:
      var value = new proto.commonmodule.CMV;
      reader.readMessage(value,proto.commonmodule.CMV.deserializeBinaryFromReader);
      msg.setPhsc(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.WYE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.WYE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.WYE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.WYE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNet();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getNeut();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getPhsa();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getPhsb();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
  f = message.getPhsc();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.CMV.serializeBinaryToWriter
    );
  }
};


/**
 * optional CMV net = 1;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.WYE.prototype.getNet = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 1));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.WYE} returns this
*/
proto.commonmodule.WYE.prototype.setNet = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.WYE} returns this
 */
proto.commonmodule.WYE.prototype.clearNet = function() {
  return this.setNet(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.WYE.prototype.hasNet = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional CMV neut = 2;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.WYE.prototype.getNeut = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 2));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.WYE} returns this
*/
proto.commonmodule.WYE.prototype.setNeut = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.WYE} returns this
 */
proto.commonmodule.WYE.prototype.clearNeut = function() {
  return this.setNeut(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.WYE.prototype.hasNeut = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional CMV phsA = 3;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.WYE.prototype.getPhsa = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 3));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.WYE} returns this
*/
proto.commonmodule.WYE.prototype.setPhsa = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.WYE} returns this
 */
proto.commonmodule.WYE.prototype.clearPhsa = function() {
  return this.setPhsa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.WYE.prototype.hasPhsa = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional CMV phsB = 4;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.WYE.prototype.getPhsb = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 4));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.WYE} returns this
*/
proto.commonmodule.WYE.prototype.setPhsb = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.WYE} returns this
 */
proto.commonmodule.WYE.prototype.clearPhsb = function() {
  return this.setPhsb(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.WYE.prototype.hasPhsb = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional CMV phsC = 5;
 * @return {?proto.commonmodule.CMV}
 */
proto.commonmodule.WYE.prototype.getPhsc = function() {
  return /** @type{?proto.commonmodule.CMV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.CMV, 5));
};


/**
 * @param {?proto.commonmodule.CMV|undefined} value
 * @return {!proto.commonmodule.WYE} returns this
*/
proto.commonmodule.WYE.prototype.setPhsc = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.WYE} returns this
 */
proto.commonmodule.WYE.prototype.clearPhsc = function() {
  return this.setPhsc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.WYE.prototype.hasPhsc = function() {
  return jspb.Message.getField(this, 5) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.ReadingMMXU.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.ReadingMMXU.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.ReadingMMXU} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMXU.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    a: (f = msg.getA()) && proto.commonmodule.WYE.toObject(includeInstance, f),
    clcmth: (f = msg.getClcmth()) && proto.commonmodule.ENG_CalcMethodKind.toObject(includeInstance, f),
    hz: (f = msg.getHz()) && proto.commonmodule.MV.toObject(includeInstance, f),
    pf: (f = msg.getPf()) && proto.commonmodule.WYE.toObject(includeInstance, f),
    pfsign: (f = msg.getPfsign()) && proto.commonmodule.ENG_PFSignKind.toObject(includeInstance, f),
    phv: (f = msg.getPhv()) && proto.commonmodule.WYE.toObject(includeInstance, f),
    ppv: (f = msg.getPpv()) && proto.commonmodule.DEL.toObject(includeInstance, f),
    va: (f = msg.getVa()) && proto.commonmodule.WYE.toObject(includeInstance, f),
    pb_var: (f = msg.getVar()) && proto.commonmodule.WYE.toObject(includeInstance, f),
    w: (f = msg.getW()) && proto.commonmodule.WYE.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.ReadingMMXU}
 */
proto.commonmodule.ReadingMMXU.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.ReadingMMXU;
  return proto.commonmodule.ReadingMMXU.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.ReadingMMXU} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.ReadingMMXU}
 */
proto.commonmodule.ReadingMMXU.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setA(value);
      break;
    case 3:
      var value = new proto.commonmodule.ENG_CalcMethodKind;
      reader.readMessage(value,proto.commonmodule.ENG_CalcMethodKind.deserializeBinaryFromReader);
      msg.setClcmth(value);
      break;
    case 4:
      var value = new proto.commonmodule.MV;
      reader.readMessage(value,proto.commonmodule.MV.deserializeBinaryFromReader);
      msg.setHz(value);
      break;
    case 5:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setPf(value);
      break;
    case 6:
      var value = new proto.commonmodule.ENG_PFSignKind;
      reader.readMessage(value,proto.commonmodule.ENG_PFSignKind.deserializeBinaryFromReader);
      msg.setPfsign(value);
      break;
    case 7:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setPhv(value);
      break;
    case 8:
      var value = new proto.commonmodule.DEL;
      reader.readMessage(value,proto.commonmodule.DEL.deserializeBinaryFromReader);
      msg.setPpv(value);
      break;
    case 9:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setVa(value);
      break;
    case 10:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setVar(value);
      break;
    case 11:
      var value = new proto.commonmodule.WYE;
      reader.readMessage(value,proto.commonmodule.WYE.deserializeBinaryFromReader);
      msg.setW(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.ReadingMMXU.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.ReadingMMXU.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.ReadingMMXU} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.ReadingMMXU.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getA();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
  f = message.getClcmth();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.ENG_CalcMethodKind.serializeBinaryToWriter
    );
  }
  f = message.getHz();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.MV.serializeBinaryToWriter
    );
  }
  f = message.getPf();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
  f = message.getPfsign();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.commonmodule.ENG_PFSignKind.serializeBinaryToWriter
    );
  }
  f = message.getPhv();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
  f = message.getPpv();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.commonmodule.DEL.serializeBinaryToWriter
    );
  }
  f = message.getVa();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
  f = message.getVar();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
  f = message.getW();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.commonmodule.WYE.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.ReadingMMXU.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional WYE A = 2;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getA = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 2));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setA = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearA = function() {
  return this.setA(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasA = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ENG_CalcMethodKind ClcMth = 3;
 * @return {?proto.commonmodule.ENG_CalcMethodKind}
 */
proto.commonmodule.ReadingMMXU.prototype.getClcmth = function() {
  return /** @type{?proto.commonmodule.ENG_CalcMethodKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ENG_CalcMethodKind, 3));
};


/**
 * @param {?proto.commonmodule.ENG_CalcMethodKind|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setClcmth = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearClcmth = function() {
  return this.setClcmth(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasClcmth = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional MV Hz = 4;
 * @return {?proto.commonmodule.MV}
 */
proto.commonmodule.ReadingMMXU.prototype.getHz = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MV, 4));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setHz = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearHz = function() {
  return this.setHz(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasHz = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional WYE PF = 5;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getPf = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 5));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setPf = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearPf = function() {
  return this.setPf(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasPf = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional ENG_PFSignKind PFSign = 6;
 * @return {?proto.commonmodule.ENG_PFSignKind}
 */
proto.commonmodule.ReadingMMXU.prototype.getPfsign = function() {
  return /** @type{?proto.commonmodule.ENG_PFSignKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ENG_PFSignKind, 6));
};


/**
 * @param {?proto.commonmodule.ENG_PFSignKind|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setPfsign = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearPfsign = function() {
  return this.setPfsign(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasPfsign = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional WYE PhV = 7;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getPhv = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 7));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setPhv = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearPhv = function() {
  return this.setPhv(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasPhv = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional DEL PPV = 8;
 * @return {?proto.commonmodule.DEL}
 */
proto.commonmodule.ReadingMMXU.prototype.getPpv = function() {
  return /** @type{?proto.commonmodule.DEL} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.DEL, 8));
};


/**
 * @param {?proto.commonmodule.DEL|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setPpv = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearPpv = function() {
  return this.setPpv(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasPpv = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional WYE VA = 9;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getVa = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 9));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setVa = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearVa = function() {
  return this.setVa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasVa = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional WYE VAr = 10;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getVar = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 10));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setVar = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearVar = function() {
  return this.setVar(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasVar = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional WYE W = 11;
 * @return {?proto.commonmodule.WYE}
 */
proto.commonmodule.ReadingMMXU.prototype.getW = function() {
  return /** @type{?proto.commonmodule.WYE} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.WYE, 11));
};


/**
 * @param {?proto.commonmodule.WYE|undefined} value
 * @return {!proto.commonmodule.ReadingMMXU} returns this
*/
proto.commonmodule.ReadingMMXU.prototype.setW = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.ReadingMMXU} returns this
 */
proto.commonmodule.ReadingMMXU.prototype.clearW = function() {
  return this.setW(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.ReadingMMXU.prototype.hasW = function() {
  return jspb.Message.getField(this, 11) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusAndEventXCBR.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusAndEventXCBR} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusAndEventXCBR.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnodeforeventandstatus: (f = msg.getLogicalnodeforeventandstatus()) && proto.commonmodule.LogicalNodeForEventAndStatus.toObject(includeInstance, f),
    dynamictest: (f = msg.getDynamictest()) && proto.commonmodule.ENS_DynamicTestKind.toObject(includeInstance, f),
    pos: (f = msg.getPos()) && proto.commonmodule.PhaseDPS.toObject(includeInstance, f),
    protectionpickup: (f = msg.getProtectionpickup()) && proto.commonmodule.ACD.toObject(includeInstance, f),
    protectionmode: (f = msg.getProtectionmode()) && proto.commonmodule.StatusINS.toObject(includeInstance, f),
    recloseenabled: (f = msg.getRecloseenabled()) && proto.commonmodule.PhaseSPS.toObject(includeInstance, f),
    reclosingaction: (f = msg.getReclosingaction()) && proto.commonmodule.PhaseRecloseAction.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusAndEventXCBR}
 */
proto.commonmodule.StatusAndEventXCBR.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusAndEventXCBR;
  return proto.commonmodule.StatusAndEventXCBR.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusAndEventXCBR} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusAndEventXCBR}
 */
proto.commonmodule.StatusAndEventXCBR.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNodeForEventAndStatus;
      reader.readMessage(value,proto.commonmodule.LogicalNodeForEventAndStatus.deserializeBinaryFromReader);
      msg.setLogicalnodeforeventandstatus(value);
      break;
    case 2:
      var value = new proto.commonmodule.ENS_DynamicTestKind;
      reader.readMessage(value,proto.commonmodule.ENS_DynamicTestKind.deserializeBinaryFromReader);
      msg.setDynamictest(value);
      break;
    case 3:
      var value = new proto.commonmodule.PhaseDPS;
      reader.readMessage(value,proto.commonmodule.PhaseDPS.deserializeBinaryFromReader);
      msg.setPos(value);
      break;
    case 4:
      var value = new proto.commonmodule.ACD;
      reader.readMessage(value,proto.commonmodule.ACD.deserializeBinaryFromReader);
      msg.setProtectionpickup(value);
      break;
    case 5:
      var value = new proto.commonmodule.StatusINS;
      reader.readMessage(value,proto.commonmodule.StatusINS.deserializeBinaryFromReader);
      msg.setProtectionmode(value);
      break;
    case 6:
      var value = new proto.commonmodule.PhaseSPS;
      reader.readMessage(value,proto.commonmodule.PhaseSPS.deserializeBinaryFromReader);
      msg.setRecloseenabled(value);
      break;
    case 7:
      var value = new proto.commonmodule.PhaseRecloseAction;
      reader.readMessage(value,proto.commonmodule.PhaseRecloseAction.deserializeBinaryFromReader);
      msg.setReclosingaction(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusAndEventXCBR.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusAndEventXCBR} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusAndEventXCBR.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforeventandstatus();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNodeForEventAndStatus.serializeBinaryToWriter
    );
  }
  f = message.getDynamictest();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ENS_DynamicTestKind.serializeBinaryToWriter
    );
  }
  f = message.getPos();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.PhaseDPS.serializeBinaryToWriter
    );
  }
  f = message.getProtectionpickup();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.commonmodule.ACD.serializeBinaryToWriter
    );
  }
  f = message.getProtectionmode();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.commonmodule.StatusINS.serializeBinaryToWriter
    );
  }
  f = message.getRecloseenabled();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.commonmodule.PhaseSPS.serializeBinaryToWriter
    );
  }
  f = message.getReclosingaction();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      proto.commonmodule.PhaseRecloseAction.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNodeForEventAndStatus logicalNodeForEventAndStatus = 1;
 * @return {?proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getLogicalnodeforeventandstatus = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForEventAndStatus} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNodeForEventAndStatus, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForEventAndStatus|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setLogicalnodeforeventandstatus = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearLogicalnodeforeventandstatus = function() {
  return this.setLogicalnodeforeventandstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasLogicalnodeforeventandstatus = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ENS_DynamicTestKind DynamicTest = 2;
 * @return {?proto.commonmodule.ENS_DynamicTestKind}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getDynamictest = function() {
  return /** @type{?proto.commonmodule.ENS_DynamicTestKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ENS_DynamicTestKind, 2));
};


/**
 * @param {?proto.commonmodule.ENS_DynamicTestKind|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setDynamictest = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearDynamictest = function() {
  return this.setDynamictest(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasDynamictest = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional PhaseDPS Pos = 3;
 * @return {?proto.commonmodule.PhaseDPS}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getPos = function() {
  return /** @type{?proto.commonmodule.PhaseDPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.PhaseDPS, 3));
};


/**
 * @param {?proto.commonmodule.PhaseDPS|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setPos = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearPos = function() {
  return this.setPos(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasPos = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ACD ProtectionPickup = 4;
 * @return {?proto.commonmodule.ACD}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getProtectionpickup = function() {
  return /** @type{?proto.commonmodule.ACD} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ACD, 4));
};


/**
 * @param {?proto.commonmodule.ACD|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setProtectionpickup = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearProtectionpickup = function() {
  return this.setProtectionpickup(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasProtectionpickup = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional StatusINS ProtectionMode = 5;
 * @return {?proto.commonmodule.StatusINS}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getProtectionmode = function() {
  return /** @type{?proto.commonmodule.StatusINS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.StatusINS, 5));
};


/**
 * @param {?proto.commonmodule.StatusINS|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setProtectionmode = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearProtectionmode = function() {
  return this.setProtectionmode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasProtectionmode = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional PhaseSPS RecloseEnabled = 6;
 * @return {?proto.commonmodule.PhaseSPS}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getRecloseenabled = function() {
  return /** @type{?proto.commonmodule.PhaseSPS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.PhaseSPS, 6));
};


/**
 * @param {?proto.commonmodule.PhaseSPS|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setRecloseenabled = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearRecloseenabled = function() {
  return this.setRecloseenabled(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasRecloseenabled = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional PhaseRecloseAction ReclosingAction = 7;
 * @return {?proto.commonmodule.PhaseRecloseAction}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.getReclosingaction = function() {
  return /** @type{?proto.commonmodule.PhaseRecloseAction} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.PhaseRecloseAction, 7));
};


/**
 * @param {?proto.commonmodule.PhaseRecloseAction|undefined} value
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
*/
proto.commonmodule.StatusAndEventXCBR.prototype.setReclosingaction = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusAndEventXCBR} returns this
 */
proto.commonmodule.StatusAndEventXCBR.prototype.clearReclosingaction = function() {
  return this.setReclosingaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusAndEventXCBR.prototype.hasReclosingaction = function() {
  return jspb.Message.getField(this, 7) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusINC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusINC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusINC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusINC.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusINC}
 */
proto.commonmodule.StatusINC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusINC;
  return proto.commonmodule.StatusINC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusINC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusINC}
 */
proto.commonmodule.StatusINC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusINC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusINC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusINC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusINC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0) {
    writer.writeInt32(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.StatusINC.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.StatusINC} returns this
*/
proto.commonmodule.StatusINC.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusINC} returns this
 */
proto.commonmodule.StatusINC.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusINC.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional int32 stVal = 2;
 * @return {number}
 */
proto.commonmodule.StatusINC.prototype.getStval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.StatusINC} returns this
 */
proto.commonmodule.StatusINC.prototype.setStval = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.StatusINC.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.StatusINC} returns this
*/
proto.commonmodule.StatusINC.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusINC} returns this
 */
proto.commonmodule.StatusINC.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusINC.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusISC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusISC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusISC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusISC.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusISC}
 */
proto.commonmodule.StatusISC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusISC;
  return proto.commonmodule.StatusISC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusISC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusISC}
 */
proto.commonmodule.StatusISC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusISC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusISC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusISC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusISC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f !== 0) {
    writer.writeInt32(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.StatusISC.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.StatusISC} returns this
*/
proto.commonmodule.StatusISC.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusISC} returns this
 */
proto.commonmodule.StatusISC.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusISC.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional int32 stVal = 2;
 * @return {number}
 */
proto.commonmodule.StatusISC.prototype.getStval = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.commonmodule.StatusISC} returns this
 */
proto.commonmodule.StatusISC.prototype.setStval = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.StatusISC.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.StatusISC} returns this
*/
proto.commonmodule.StatusISC.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusISC} returns this
 */
proto.commonmodule.StatusISC.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusISC.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusMessageInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusMessageInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusMessageInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusMessageInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
    messageinfo: (f = msg.getMessageinfo()) && proto.commonmodule.MessageInfo.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusMessageInfo}
 */
proto.commonmodule.StatusMessageInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusMessageInfo;
  return proto.commonmodule.StatusMessageInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusMessageInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusMessageInfo}
 */
proto.commonmodule.StatusMessageInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.MessageInfo;
      reader.readMessage(value,proto.commonmodule.MessageInfo.deserializeBinaryFromReader);
      msg.setMessageinfo(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusMessageInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusMessageInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusMessageInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusMessageInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.MessageInfo.serializeBinaryToWriter
    );
  }
};


/**
 * optional MessageInfo messageInfo = 1;
 * @return {?proto.commonmodule.MessageInfo}
 */
proto.commonmodule.StatusMessageInfo.prototype.getMessageinfo = function() {
  return /** @type{?proto.commonmodule.MessageInfo} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.MessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.MessageInfo|undefined} value
 * @return {!proto.commonmodule.StatusMessageInfo} returns this
*/
proto.commonmodule.StatusMessageInfo.prototype.setMessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusMessageInfo} returns this
 */
proto.commonmodule.StatusMessageInfo.prototype.clearMessageinfo = function() {
  return this.setMessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusMessageInfo.prototype.hasMessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StatusValue.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StatusValue.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StatusValue} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusValue.toObject = function(includeInstance, msg) {
  var f, obj = {
    identifiedobject: (f = msg.getIdentifiedobject()) && proto.commonmodule.IdentifiedObject.toObject(includeInstance, f),
    modblk: (f = msg.getModblk()) && google_protobuf_wrappers_pb.BoolValue.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StatusValue}
 */
proto.commonmodule.StatusValue.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StatusValue;
  return proto.commonmodule.StatusValue.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StatusValue} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StatusValue}
 */
proto.commonmodule.StatusValue.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.IdentifiedObject;
      reader.readMessage(value,proto.commonmodule.IdentifiedObject.deserializeBinaryFromReader);
      msg.setIdentifiedobject(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.BoolValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.BoolValue.deserializeBinaryFromReader);
      msg.setModblk(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StatusValue.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StatusValue.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StatusValue} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StatusValue.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getIdentifiedobject();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.IdentifiedObject.serializeBinaryToWriter
    );
  }
  f = message.getModblk();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.BoolValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional IdentifiedObject identifiedObject = 1;
 * @return {?proto.commonmodule.IdentifiedObject}
 */
proto.commonmodule.StatusValue.prototype.getIdentifiedobject = function() {
  return /** @type{?proto.commonmodule.IdentifiedObject} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.IdentifiedObject, 1));
};


/**
 * @param {?proto.commonmodule.IdentifiedObject|undefined} value
 * @return {!proto.commonmodule.StatusValue} returns this
*/
proto.commonmodule.StatusValue.prototype.setIdentifiedobject = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusValue} returns this
 */
proto.commonmodule.StatusValue.prototype.clearIdentifiedobject = function() {
  return this.setIdentifiedobject(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusValue.prototype.hasIdentifiedobject = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.BoolValue modBlk = 2;
 * @return {?proto.google.protobuf.BoolValue}
 */
proto.commonmodule.StatusValue.prototype.getModblk = function() {
  return /** @type{?proto.google.protobuf.BoolValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.BoolValue, 2));
};


/**
 * @param {?proto.google.protobuf.BoolValue|undefined} value
 * @return {!proto.commonmodule.StatusValue} returns this
*/
proto.commonmodule.StatusValue.prototype.setModblk = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StatusValue} returns this
 */
proto.commonmodule.StatusValue.prototype.clearModblk = function() {
  return this.setModblk(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StatusValue.prototype.hasModblk = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.VSS.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.VSS.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.VSS} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.VSS.toObject = function(includeInstance, msg) {
  var f, obj = {
    q: (f = msg.getQ()) && proto.commonmodule.Quality.toObject(includeInstance, f),
    stval: jspb.Message.getFieldWithDefault(msg, 2, ""),
    t: (f = msg.getT()) && proto.commonmodule.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.VSS}
 */
proto.commonmodule.VSS.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.VSS;
  return proto.commonmodule.VSS.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.VSS} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.VSS}
 */
proto.commonmodule.VSS.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.Quality;
      reader.readMessage(value,proto.commonmodule.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readString());
      msg.setStval(value);
      break;
    case 3:
      var value = new proto.commonmodule.Timestamp;
      reader.readMessage(value,proto.commonmodule.Timestamp.deserializeBinaryFromReader);
      msg.setT(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.VSS.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.VSS.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.VSS} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.VSS.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.Quality.serializeBinaryToWriter
    );
  }
  f = message.getStval();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getT();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.commonmodule.VSS.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.commonmodule.VSS} returns this
*/
proto.commonmodule.VSS.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.VSS} returns this
 */
proto.commonmodule.VSS.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.VSS.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string stVal = 2;
 * @return {string}
 */
proto.commonmodule.VSS.prototype.getStval = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.VSS} returns this
 */
proto.commonmodule.VSS.prototype.setStval = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.commonmodule.VSS.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.commonmodule.VSS} returns this
*/
proto.commonmodule.VSS.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.VSS} returns this
 */
proto.commonmodule.VSS.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.VSS.prototype.hasT = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.StringEventAndStatusGGIO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.StringEventAndStatusGGIO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StringEventAndStatusGGIO.toObject = function(includeInstance, msg) {
  var f, obj = {
    logicalnode: (f = msg.getLogicalnode()) && proto.commonmodule.LogicalNode.toObject(includeInstance, f),
    phase: (f = msg.getPhase()) && proto.commonmodule.Optional_PhaseCodeKind.toObject(includeInstance, f),
    strin: (f = msg.getStrin()) && proto.commonmodule.VSS.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.StringEventAndStatusGGIO}
 */
proto.commonmodule.StringEventAndStatusGGIO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.StringEventAndStatusGGIO;
  return proto.commonmodule.StringEventAndStatusGGIO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.StringEventAndStatusGGIO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.StringEventAndStatusGGIO}
 */
proto.commonmodule.StringEventAndStatusGGIO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.LogicalNode;
      reader.readMessage(value,proto.commonmodule.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.commonmodule.Optional_PhaseCodeKind;
      reader.readMessage(value,proto.commonmodule.Optional_PhaseCodeKind.deserializeBinaryFromReader);
      msg.setPhase(value);
      break;
    case 3:
      var value = new proto.commonmodule.VSS;
      reader.readMessage(value,proto.commonmodule.VSS.deserializeBinaryFromReader);
      msg.setStrin(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.StringEventAndStatusGGIO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.StringEventAndStatusGGIO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.StringEventAndStatusGGIO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getPhase();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.Optional_PhaseCodeKind.serializeBinaryToWriter
    );
  }
  f = message.getStrin();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.commonmodule.VSS.serializeBinaryToWriter
    );
  }
};


/**
 * optional LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
*/
proto.commonmodule.StringEventAndStatusGGIO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Optional_PhaseCodeKind Phase = 2;
 * @return {?proto.commonmodule.Optional_PhaseCodeKind}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.getPhase = function() {
  return /** @type{?proto.commonmodule.Optional_PhaseCodeKind} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.Optional_PhaseCodeKind, 2));
};


/**
 * @param {?proto.commonmodule.Optional_PhaseCodeKind|undefined} value
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
*/
proto.commonmodule.StringEventAndStatusGGIO.prototype.setPhase = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.clearPhase = function() {
  return this.setPhase(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.hasPhase = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional VSS StrIn = 3;
 * @return {?proto.commonmodule.VSS}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.getStrin = function() {
  return /** @type{?proto.commonmodule.VSS} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.VSS, 3));
};


/**
 * @param {?proto.commonmodule.VSS|undefined} value
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
*/
proto.commonmodule.StringEventAndStatusGGIO.prototype.setStrin = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.StringEventAndStatusGGIO} returns this
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.clearStrin = function() {
  return this.setStrin(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.StringEventAndStatusGGIO.prototype.hasStrin = function() {
  return jspb.Message.getField(this, 3) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.SwitchPoint.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.SwitchPoint.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.SwitchPoint} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SwitchPoint.toObject = function(includeInstance, msg) {
  var f, obj = {
    pos: (f = msg.getPos()) && proto.commonmodule.ControlDPC.toObject(includeInstance, f),
    starttime: (f = msg.getStarttime()) && proto.commonmodule.ControlTimestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.SwitchPoint}
 */
proto.commonmodule.SwitchPoint.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.SwitchPoint;
  return proto.commonmodule.SwitchPoint.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.SwitchPoint} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.SwitchPoint}
 */
proto.commonmodule.SwitchPoint.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.ControlDPC;
      reader.readMessage(value,proto.commonmodule.ControlDPC.deserializeBinaryFromReader);
      msg.setPos(value);
      break;
    case 2:
      var value = new proto.commonmodule.ControlTimestamp;
      reader.readMessage(value,proto.commonmodule.ControlTimestamp.deserializeBinaryFromReader);
      msg.setStarttime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.SwitchPoint.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.SwitchPoint.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.SwitchPoint} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SwitchPoint.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPos();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.commonmodule.ControlDPC.serializeBinaryToWriter
    );
  }
  f = message.getStarttime();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.commonmodule.ControlTimestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional ControlDPC Pos = 1;
 * @return {?proto.commonmodule.ControlDPC}
 */
proto.commonmodule.SwitchPoint.prototype.getPos = function() {
  return /** @type{?proto.commonmodule.ControlDPC} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlDPC, 1));
};


/**
 * @param {?proto.commonmodule.ControlDPC|undefined} value
 * @return {!proto.commonmodule.SwitchPoint} returns this
*/
proto.commonmodule.SwitchPoint.prototype.setPos = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.SwitchPoint} returns this
 */
proto.commonmodule.SwitchPoint.prototype.clearPos = function() {
  return this.setPos(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.SwitchPoint.prototype.hasPos = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlTimestamp startTime = 2;
 * @return {?proto.commonmodule.ControlTimestamp}
 */
proto.commonmodule.SwitchPoint.prototype.getStarttime = function() {
  return /** @type{?proto.commonmodule.ControlTimestamp} */ (
    jspb.Message.getWrapperField(this, proto.commonmodule.ControlTimestamp, 2));
};


/**
 * @param {?proto.commonmodule.ControlTimestamp|undefined} value
 * @return {!proto.commonmodule.SwitchPoint} returns this
*/
proto.commonmodule.SwitchPoint.prototype.setStarttime = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.commonmodule.SwitchPoint} returns this
 */
proto.commonmodule.SwitchPoint.prototype.clearStarttime = function() {
  return this.setStarttime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.commonmodule.SwitchPoint.prototype.hasStarttime = function() {
  return jspb.Message.getField(this, 2) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.commonmodule.SwitchCSG.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.SwitchCSG.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.SwitchCSG.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.SwitchCSG} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SwitchCSG.toObject = function(includeInstance, msg) {
  var f, obj = {
    crvptsList: jspb.Message.toObjectList(msg.getCrvptsList(),
    proto.commonmodule.SwitchPoint.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.SwitchCSG}
 */
proto.commonmodule.SwitchCSG.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.SwitchCSG;
  return proto.commonmodule.SwitchCSG.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.SwitchCSG} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.SwitchCSG}
 */
proto.commonmodule.SwitchCSG.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.commonmodule.SwitchPoint;
      reader.readMessage(value,proto.commonmodule.SwitchPoint.deserializeBinaryFromReader);
      msg.addCrvpts(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.SwitchCSG.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.SwitchCSG.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.SwitchCSG} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.SwitchCSG.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCrvptsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.commonmodule.SwitchPoint.serializeBinaryToWriter
    );
  }
};


/**
 * repeated SwitchPoint crvPts = 1;
 * @return {!Array<!proto.commonmodule.SwitchPoint>}
 */
proto.commonmodule.SwitchCSG.prototype.getCrvptsList = function() {
  return /** @type{!Array<!proto.commonmodule.SwitchPoint>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.commonmodule.SwitchPoint, 1));
};


/**
 * @param {!Array<!proto.commonmodule.SwitchPoint>} value
 * @return {!proto.commonmodule.SwitchCSG} returns this
*/
proto.commonmodule.SwitchCSG.prototype.setCrvptsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.commonmodule.SwitchPoint=} opt_value
 * @param {number=} opt_index
 * @return {!proto.commonmodule.SwitchPoint}
 */
proto.commonmodule.SwitchCSG.prototype.addCrvpts = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.commonmodule.SwitchPoint, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.commonmodule.SwitchCSG} returns this
 */
proto.commonmodule.SwitchCSG.prototype.clearCrvptsList = function() {
  return this.setCrvptsList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.VSC.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.VSC.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.VSC} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.VSC.toObject = function(includeInstance, msg) {
  var f, obj = {
    ctlval: jspb.Message.getFieldWithDefault(msg, 1, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.VSC}
 */
proto.commonmodule.VSC.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.VSC;
  return proto.commonmodule.VSC.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.VSC} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.VSC}
 */
proto.commonmodule.VSC.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readString());
      msg.setCtlval(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.VSC.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.VSC.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.VSC} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.VSC.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCtlval();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
};


/**
 * optional string ctlVal = 1;
 * @return {string}
 */
proto.commonmodule.VSC.prototype.getCtlval = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.commonmodule.VSC} returns this
 */
proto.commonmodule.VSC.prototype.setCtlval = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_ControlModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_ControlModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_ControlModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ControlModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_ControlModeKind}
 */
proto.commonmodule.Optional_ControlModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_ControlModeKind;
  return proto.commonmodule.Optional_ControlModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_ControlModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_ControlModeKind}
 */
proto.commonmodule.Optional_ControlModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.ControlModeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_ControlModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_ControlModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_ControlModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ControlModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional ControlModeKind value = 1;
 * @return {!proto.commonmodule.ControlModeKind}
 */
proto.commonmodule.Optional_ControlModeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.ControlModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.ControlModeKind} value
 * @return {!proto.commonmodule.Optional_ControlModeKind} returns this
 */
proto.commonmodule.Optional_ControlModeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_DirectionModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_DirectionModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_DirectionModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DirectionModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_DirectionModeKind}
 */
proto.commonmodule.Optional_DirectionModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_DirectionModeKind;
  return proto.commonmodule.Optional_DirectionModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_DirectionModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_DirectionModeKind}
 */
proto.commonmodule.Optional_DirectionModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.DirectionModeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_DirectionModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_DirectionModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_DirectionModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_DirectionModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional DirectionModeKind value = 1;
 * @return {!proto.commonmodule.DirectionModeKind}
 */
proto.commonmodule.Optional_DirectionModeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.DirectionModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.DirectionModeKind} value
 * @return {!proto.commonmodule.Optional_DirectionModeKind} returns this
 */
proto.commonmodule.Optional_DirectionModeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_ReactivePowerControlKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_ReactivePowerControlKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_ReactivePowerControlKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ReactivePowerControlKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_ReactivePowerControlKind}
 */
proto.commonmodule.Optional_ReactivePowerControlKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_ReactivePowerControlKind;
  return proto.commonmodule.Optional_ReactivePowerControlKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_ReactivePowerControlKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_ReactivePowerControlKind}
 */
proto.commonmodule.Optional_ReactivePowerControlKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.ReactivePowerControlKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_ReactivePowerControlKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_ReactivePowerControlKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_ReactivePowerControlKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_ReactivePowerControlKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional ReactivePowerControlKind value = 1;
 * @return {!proto.commonmodule.ReactivePowerControlKind}
 */
proto.commonmodule.Optional_ReactivePowerControlKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.ReactivePowerControlKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.ReactivePowerControlKind} value
 * @return {!proto.commonmodule.Optional_ReactivePowerControlKind} returns this
 */
proto.commonmodule.Optional_ReactivePowerControlKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_RealPowerControlKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_RealPowerControlKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_RealPowerControlKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_RealPowerControlKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_RealPowerControlKind}
 */
proto.commonmodule.Optional_RealPowerControlKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_RealPowerControlKind;
  return proto.commonmodule.Optional_RealPowerControlKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_RealPowerControlKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_RealPowerControlKind}
 */
proto.commonmodule.Optional_RealPowerControlKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.RealPowerControlKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_RealPowerControlKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_RealPowerControlKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_RealPowerControlKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_RealPowerControlKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional RealPowerControlKind value = 1;
 * @return {!proto.commonmodule.RealPowerControlKind}
 */
proto.commonmodule.Optional_RealPowerControlKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.RealPowerControlKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.RealPowerControlKind} value
 * @return {!proto.commonmodule.Optional_RealPowerControlKind} returns this
 */
proto.commonmodule.Optional_RealPowerControlKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_StateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_StateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_StateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_StateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_StateKind}
 */
proto.commonmodule.Optional_StateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_StateKind;
  return proto.commonmodule.Optional_StateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_StateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_StateKind}
 */
proto.commonmodule.Optional_StateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.StateKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_StateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_StateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_StateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_StateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional StateKind value = 1;
 * @return {!proto.commonmodule.StateKind}
 */
proto.commonmodule.Optional_StateKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.StateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.StateKind} value
 * @return {!proto.commonmodule.Optional_StateKind} returns this
 */
proto.commonmodule.Optional_StateKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.commonmodule.Optional_VoltLimitModeKind.prototype.toObject = function(opt_includeInstance) {
  return proto.commonmodule.Optional_VoltLimitModeKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.commonmodule.Optional_VoltLimitModeKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_VoltLimitModeKind.toObject = function(includeInstance, msg) {
  var f, obj = {
    value: jspb.Message.getFieldWithDefault(msg, 1, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.commonmodule.Optional_VoltLimitModeKind}
 */
proto.commonmodule.Optional_VoltLimitModeKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.commonmodule.Optional_VoltLimitModeKind;
  return proto.commonmodule.Optional_VoltLimitModeKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.commonmodule.Optional_VoltLimitModeKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.commonmodule.Optional_VoltLimitModeKind}
 */
proto.commonmodule.Optional_VoltLimitModeKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.commonmodule.VoltLimitModeKind} */ (reader.readEnum());
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.commonmodule.Optional_VoltLimitModeKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.commonmodule.Optional_VoltLimitModeKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.commonmodule.Optional_VoltLimitModeKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.commonmodule.Optional_VoltLimitModeKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValue();
  if (f !== 0.0) {
    writer.writeEnum(
      1,
      f
    );
  }
};


/**
 * optional VoltLimitModeKind value = 1;
 * @return {!proto.commonmodule.VoltLimitModeKind}
 */
proto.commonmodule.Optional_VoltLimitModeKind.prototype.getValue = function() {
  return /** @type {!proto.commonmodule.VoltLimitModeKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.commonmodule.VoltLimitModeKind} value
 * @return {!proto.commonmodule.Optional_VoltLimitModeKind} returns this
 */
proto.commonmodule.Optional_VoltLimitModeKind.prototype.setValue = function(value) {
  return jspb.Message.setProto3EnumField(this, 1, value);
};


/**
 * @enum {number}
 */
proto.commonmodule.FaultDirectionKind = {
  FAULTDIRECTIONKIND_UNDEFINED: 0,
  FAULTDIRECTIONKIND_UNKNOWN: 1,
  FAULTDIRECTIONKIND_FORWARD: 2,
  FAULTDIRECTIONKIND_BACKWARD: 3,
  FAULTDIRECTIONKIND_BOTH: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.PhaseFaultDirectionKind = {
  PHASEFAULTDIRECTIONKIND_UNDEFINED: 0,
  PHASEFAULTDIRECTIONKIND_UNKNOWN: 1,
  PHASEFAULTDIRECTIONKIND_FORWARD: 2,
  PHASEFAULTDIRECTIONKIND_BACKWARD: 3
};

/**
 * @enum {number}
 */
proto.commonmodule.UnitSymbolKind = {
  UNITSYMBOLKIND_NONE: 0,
  UNITSYMBOLKIND_METER: 2,
  UNITSYMBOLKIND_GRAM: 3,
  UNITSYMBOLKIND_AMP: 5,
  UNITSYMBOLKIND_DEG: 9,
  UNITSYMBOLKIND_RAD: 10,
  UNITSYMBOLKIND_DEGC: 23,
  UNITSYMBOLKIND_FARAD: 25,
  UNITSYMBOLKIND_SEC: 27,
  UNITSYMBOLKIND_HENRY: 28,
  UNITSYMBOLKIND_V: 29,
  UNITSYMBOLKIND_OHM: 30,
  UNITSYMBOLKIND_JOULE: 31,
  UNITSYMBOLKIND_NEWTON: 32,
  UNITSYMBOLKIND_HZ: 33,
  UNITSYMBOLKIND_W: 38,
  UNITSYMBOLKIND_PA: 39,
  UNITSYMBOLKIND_M2: 41,
  UNITSYMBOLKIND_SIEMENS: 53,
  UNITSYMBOLKIND_VA: 61,
  UNITSYMBOLKIND_VAR: 63,
  UNITSYMBOLKIND_WPERVA: 65,
  UNITSYMBOLKIND_VAH: 71,
  UNITSYMBOLKIND_WH: 72,
  UNITSYMBOLKIND_VARH: 73,
  UNITSYMBOLKIND_HZPERS: 75,
  UNITSYMBOLKIND_WPERS: 81,
  UNITSYMBOLKIND_OTHER: 100,
  UNITSYMBOLKIND_AH: 106,
  UNITSYMBOLKIND_MIN: 159,
  UNITSYMBOLKIND_HOUR: 160,
  UNITSYMBOLKIND_M3: 166,
  UNITSYMBOLKIND_WPERM2: 179,
  UNITSYMBOLKIND_DEGF: 279,
  UNITSYMBOLKIND_MPH: 500
};

/**
 * @enum {number}
 */
proto.commonmodule.UnitMultiplierKind = {
  UNITMULTIPLIERKIND_UNDEFINED: 0,
  UNITMULTIPLIERKIND_NONE: 1,
  UNITMULTIPLIERKIND_OTHER: 2,
  UNITMULTIPLIERKIND_CENTI: 3,
  UNITMULTIPLIERKIND_DECI: 4,
  UNITMULTIPLIERKIND_GIGA: 5,
  UNITMULTIPLIERKIND_KILO: 6,
  UNITMULTIPLIERKIND_MEGA: 7,
  UNITMULTIPLIERKIND_MICRO: 8,
  UNITMULTIPLIERKIND_MILLI: 9,
  UNITMULTIPLIERKIND_NANO: 10,
  UNITMULTIPLIERKIND_PICO: 11,
  UNITMULTIPLIERKIND_TERA: 12
};

/**
 * @enum {number}
 */
proto.commonmodule.PhaseCodeKind = {
  PHASECODEKIND_NONE: 0,
  PHASECODEKIND_OTHER: 1,
  PHASECODEKIND_N: 16,
  PHASECODEKIND_C: 32,
  PHASECODEKIND_CN: 33,
  PHASECODEKIND_AC: 40,
  PHASECODEKIND_ACN: 41,
  PHASECODEKIND_B: 64,
  PHASECODEKIND_BN: 65,
  PHASECODEKIND_BC: 66,
  PHASECODEKIND_BCN: 97,
  PHASECODEKIND_A: 128,
  PHASECODEKIND_AN: 129,
  PHASECODEKIND_AB: 132,
  PHASECODEKIND_ABN: 193,
  PHASECODEKIND_ABC: 224,
  PHASECODEKIND_ABCN: 225,
  PHASECODEKIND_S2: 256,
  PHASECODEKIND_S2N: 257,
  PHASECODEKIND_S1: 512,
  PHASECODEKIND_S1N: 513,
  PHASECODEKIND_S12: 768,
  PHASECODEKIND_S12N: 769
};

/**
 * @enum {number}
 */
proto.commonmodule.ValidityKind = {
  VALIDITYKIND_UNDEFINED: 0,
  VALIDITYKIND_GOOD: 1,
  VALIDITYKIND_INVALID: 2,
  VALIDITYKIND_RESERVED: 3,
  VALIDITYKIND_QUESTIONABLE: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.SourceKind = {
  SOURCEKIND_UNDEFINED: 0,
  SOURCEKIND_PROCESS: 1,
  SOURCEKIND_SUBSTITUTED: 2
};

/**
 * @enum {number}
 */
proto.commonmodule.TimeAccuracyKind = {
  TIMEACCURACYKIND_UNDEFINED: 0,
  TIMEACCURACYKIND_T0: 7,
  TIMEACCURACYKIND_T1: 10,
  TIMEACCURACYKIND_T2: 14,
  TIMEACCURACYKIND_T3: 16,
  TIMEACCURACYKIND_T4: 18,
  TIMEACCURACYKIND_T5: 20,
  TIMEACCURACYKIND_UNSPECIFIED: 31
};

/**
 * @enum {number}
 */
proto.commonmodule.ScheduleParameterKind = {
  SCHEDULEPARAMETERKIND_UNDEFINED: 0,
  SCHEDULEPARAMETERKIND_NONE: 1,
  SCHEDULEPARAMETERKIND_OTHER: 2,
  SCHEDULEPARAMETERKIND_A_NET_MAG: 3,
  SCHEDULEPARAMETERKIND_A_NEUT_MAG: 4,
  SCHEDULEPARAMETERKIND_A_PHSA_MAG: 5,
  SCHEDULEPARAMETERKIND_A_PHSB_MAG: 6,
  SCHEDULEPARAMETERKIND_A_PHSC_MAG: 7,
  SCHEDULEPARAMETERKIND_HZ_MAG: 8,
  SCHEDULEPARAMETERKIND_PF_NET_MAG: 9,
  SCHEDULEPARAMETERKIND_PF_NEUT_MAG: 10,
  SCHEDULEPARAMETERKIND_PF_PHSA_MAG: 11,
  SCHEDULEPARAMETERKIND_PF_PHSB_MAG: 12,
  SCHEDULEPARAMETERKIND_PF_PHSC_MAG: 13,
  SCHEDULEPARAMETERKIND_PHV_NET_ANG: 14,
  SCHEDULEPARAMETERKIND_PHV_NET_MAG: 15,
  SCHEDULEPARAMETERKIND_PHV_NEUT_ANG: 16,
  SCHEDULEPARAMETERKIND_PHV_NEUT_MAG: 17,
  SCHEDULEPARAMETERKIND_PHV_PHSA_ANG: 18,
  SCHEDULEPARAMETERKIND_PHV_PHSA_MAG: 19,
  SCHEDULEPARAMETERKIND_PHV_PHSB_ANG: 20,
  SCHEDULEPARAMETERKIND_PHV_PHSB_MAG: 21,
  SCHEDULEPARAMETERKIND_PHV_PHSC_ANG: 22,
  SCHEDULEPARAMETERKIND_PHV_PHSC_MAG: 23,
  SCHEDULEPARAMETERKIND_PPV_PHSAB_ANG: 24,
  SCHEDULEPARAMETERKIND_PPV_PHSAB_MAG: 25,
  SCHEDULEPARAMETERKIND_PPV_PHSBC_ANG: 26,
  SCHEDULEPARAMETERKIND_PPV_PHSBC_MAG: 27,
  SCHEDULEPARAMETERKIND_PPV_PHSCA_ANG: 28,
  SCHEDULEPARAMETERKIND_PPV_PHSCA_MAG: 29,
  SCHEDULEPARAMETERKIND_VA_NET_MAG: 30,
  SCHEDULEPARAMETERKIND_VA_NEUT_MAG: 31,
  SCHEDULEPARAMETERKIND_VA_PHSA_MAG: 32,
  SCHEDULEPARAMETERKIND_VA_PHSB_MAG: 33,
  SCHEDULEPARAMETERKIND_VA_PHSC_MAG: 34,
  SCHEDULEPARAMETERKIND_VAR_NET_MAG: 35,
  SCHEDULEPARAMETERKIND_VAR_NEUT_MAG: 36,
  SCHEDULEPARAMETERKIND_VAR_PHSA_MAG: 37,
  SCHEDULEPARAMETERKIND_VAR_PHSB_MAG: 38,
  SCHEDULEPARAMETERKIND_VAR_PHSC_MAG: 39,
  SCHEDULEPARAMETERKIND_W_NET_MAG: 40,
  SCHEDULEPARAMETERKIND_W_NEUT_MAG: 41,
  SCHEDULEPARAMETERKIND_W_PHSA_MAG: 42,
  SCHEDULEPARAMETERKIND_W_PHSB_MAG: 43,
  SCHEDULEPARAMETERKIND_W_PHSC_MAG: 44
};

/**
 * @enum {number}
 */
proto.commonmodule.CalcMethodKind = {
  CALCMETHODKIND_UNDEFINED: 0,
  CALCMETHODKIND_P_CLASS: 11,
  CALCMETHODKIND_M_CLASS: 12,
  CALCMETHODKIND_DIFF: 13
};

/**
 * @enum {number}
 */
proto.commonmodule.GridConnectModeKind = {
  GRIDCONNECTMODEKIND_UNDEFINED: 0,
  GRIDCONNECTMODEKIND_CSI: 1,
  GRIDCONNECTMODEKIND_VC_VSI: 2,
  GRIDCONNECTMODEKIND_CC_VSI: 3,
  GRIDCONNECTMODEKIND_NONE: 98,
  GRIDCONNECTMODEKIND_OTHER: 99,
  GRIDCONNECTMODEKIND_VSI_PQ: 2000,
  GRIDCONNECTMODEKIND_VSI_VF: 2001,
  GRIDCONNECTMODEKIND_VSI_ISO: 2002
};

/**
 * @enum {number}
 */
proto.commonmodule.PFSignKind = {
  PFSIGNKIND_UNDEFINED: 0,
  PFSIGNKIND_IEC: 1,
  PFSIGNKIND_EEI: 2
};

/**
 * @enum {number}
 */
proto.commonmodule.BehaviourModeKind = {
  BEHAVIOURMODEKIND_UNDEFINED: 0,
  BEHAVIOURMODEKIND_ON: 1,
  BEHAVIOURMODEKIND_BLOCKED: 2,
  BEHAVIOURMODEKIND_TEST: 3,
  BEHAVIOURMODEKIND_TEST_BLOCKED: 4,
  BEHAVIOURMODEKIND_OFF: 5
};

/**
 * @enum {number}
 */
proto.commonmodule.DERGeneratorStateKind = {
  DERGENERATORSTATEKIND_UNDEFINED: 0,
  DERGENERATORSTATEKIND_NOT_OPERATING: 1,
  DERGENERATORSTATEKIND_OPERATING: 2,
  DERGENERATORSTATEKIND_STARTING_UP: 3,
  DERGENERATORSTATEKIND_SHUTTING_DOWN: 4,
  DERGENERATORSTATEKIND_AT_DISCONNECT_LEVEL: 5,
  DERGENERATORSTATEKIND_RAMPING_IN_POWER: 6,
  DERGENERATORSTATEKIND_RAMPING_IN_REACTIVE_POWER: 7,
  DERGENERATORSTATEKIND_STANDBY: 8,
  DERGENERATORSTATEKIND_NOT_APPLICABLE_UNKNOWN: 98,
  DERGENERATORSTATEKIND_OTHER: 99
};

/**
 * @enum {number}
 */
proto.commonmodule.DynamicTestKind = {
  DYNAMICTESTKIND_UNDEFINED: 0,
  DYNAMICTESTKIND_NONE: 1,
  DYNAMICTESTKIND_TESTING: 2,
  DYNAMICTESTKIND_OPERATING: 3,
  DYNAMICTESTKIND_FAILED: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.HealthKind = {
  HEALTHKIND_UNDEFINED: 0,
  HEALTHKIND_NONE: 1,
  HEALTHKIND_OK: 2,
  HEALTHKIND_WARNING: 3,
  HEALTHKIND_ALARM: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.SwitchingCapabilityKind = {
  SWITCHINGCAPABILITYKIND_UNDEFINED: 0,
  SWITCHINGCAPABILITYKIND_NONE: 1,
  SWITCHINGCAPABILITYKIND_OPEN: 2,
  SWITCHINGCAPABILITYKIND_CLOSE: 3,
  SWITCHINGCAPABILITYKIND_OPEN_AND_CLOSE: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.DbPosKind = {
  DBPOSKIND_UNDEFINED: 0,
  DBPOSKIND_TRANSIENT: 1,
  DBPOSKIND_CLOSED: 2,
  DBPOSKIND_OPEN: 3,
  DBPOSKIND_INVALID: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.RecloseActionKind = {
  RECLOSEACTIONKIND_UNDEFINED: 0,
  RECLOSEACTIONKIND_IDLE: 1,
  RECLOSEACTIONKIND_CYCLING: 2,
  RECLOSEACTIONKIND_LOCKOUT: 3
};

/**
 * @enum {number}
 */
proto.commonmodule.ControlModeKind = {
  CONTROLMODEKIND_UNDEFINED: 0,
  CONTROLMODEKIND_AUTO: 1,
  CONTROLMODEKIND_MANUAL: 2,
  CONTROLMODEKIND_OVERRIDE: 3,
  CONTROLMODEKIND_REMOTE: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.DirectionModeKind = {
  DIRECTIONMODEKIND_UNDEFINED: 0,
  DIRECTIONMODEKIND_LOCKED_FORWARD: 1,
  DIRECTIONMODEKIND_LOCKED_REVERSE: 2,
  DIRECTIONMODEKIND_REVERSE_IDLE: 3,
  DIRECTIONMODEKIND_BIDIRECTIONAL: 4,
  DIRECTIONMODEKIND_NEUTRAL_IDLE: 5,
  DIRECTIONMODEKIND_COGENERATION: 6,
  DIRECTIONMODEKIND_REACTIVE_BIDIRECTIONAL: 7,
  DIRECTIONMODEKIND_BIAS_BIDIRECTIONAL: 8,
  DIRECTIONMODEKIND_BIAS_COGENERATION: 9,
  DIRECTIONMODEKIND_REVERSE_COGENERATION: 10
};

/**
 * @enum {number}
 */
proto.commonmodule.ReactivePowerControlKind = {
  REACTIVEPOWERCONTROLKIND_UNDEFINED: 0,
  REACTIVEPOWERCONTROLKIND_ADVANCED: 1,
  REACTIVEPOWERCONTROLKIND_DROOP: 2,
  REACTIVEPOWERCONTROLKIND_VOLTAGE: 3,
  REACTIVEPOWERCONTROLKIND_REACTIVEPOWER: 4,
  REACTIVEPOWERCONTROLKIND_POWERFACTOR: 5
};

/**
 * @enum {number}
 */
proto.commonmodule.RealPowerControlKind = {
  REALPOWERCONTROLKIND_UNDEFINED: 0,
  REALPOWERCONTROLKIND_ADVANCED: 1,
  REALPOWERCONTROLKIND_DROOP: 2,
  REALPOWERCONTROLKIND_ISOCHRONOUS: 3,
  REALPOWERCONTROLKIND_REALPOWER: 4
};

/**
 * @enum {number}
 */
proto.commonmodule.StateKind = {
  STATEKIND_UNDEFINED: 0,
  STATEKIND_OFF: 1,
  STATEKIND_ON: 2,
  STATEKIND_STANDBY: 3
};

/**
 * @enum {number}
 */
proto.commonmodule.VoltLimitModeKind = {
  VOLTLIMITMODEKIND_UNDEFINED: 0,
  VOLTLIMITMODEKIND_OFF: 1,
  VOLTLIMITMODEKIND_HIGH_LIMIT_ONLY: 2,
  VOLTLIMITMODEKIND_LOW_LIMIT_ONLY: 3,
  VOLTLIMITMODEKIND_HIGH_LOW_LIMITS: 4,
  VOLTLIMITMODEKIND_IVVC_HIGH_LIMIT_ONLY: 5,
  VOLTLIMITMODEKIND_IVVC_LOW_LIMIT_ONLY: 6,
  VOLTLIMITMODEKIND_IVVC_HIGH_LOW_LIMITS: 7
};

goog.object.extend(exports, proto.commonmodule);
