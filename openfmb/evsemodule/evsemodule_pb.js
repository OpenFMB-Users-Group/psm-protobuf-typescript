// source: evsemodule/evsemodule.proto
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
var global =
    (typeof globalThis !== 'undefined' && globalThis) ||
    (typeof window !== 'undefined' && window) ||
    (typeof global !== 'undefined' && global) ||
    (typeof self !== 'undefined' && self) ||
    (function () { return this; }).call(null) ||
    Function('return this')();

var uml_pb = require('../uml_pb.js');
goog.object.extend(proto, uml_pb);
var google_protobuf_wrappers_pb = require('google-protobuf/google/protobuf/wrappers_pb.js');
goog.object.extend(proto, google_protobuf_wrappers_pb);
var commonmodule_commonmodule_pb = require('../commonmodule/commonmodule_pb.js');
goog.object.extend(proto, commonmodule_commonmodule_pb);
goog.exportSymbol('proto.evsemodule.CapabilityConfigurationDEAO', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityConfigurationDEDO', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityConfigurationDESE', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityRatingsDEAO', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityRatingsDEDO', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityRatingsDESE', null, global);
goog.exportSymbol('proto.evsemodule.CapabilityRatingsZCAB', null, global);
goog.exportSymbol('proto.evsemodule.ChargingStateKind', null, global);
goog.exportSymbol('proto.evsemodule.ControlDEAO', null, global);
goog.exportSymbol('proto.evsemodule.ControlDEDO', null, global);
goog.exportSymbol('proto.evsemodule.ControlDEEV', null, global);
goog.exportSymbol('proto.evsemodule.ControlDESE', null, global);
goog.exportSymbol('proto.evsemodule.DEEVControlScheduleFSCH', null, global);
goog.exportSymbol('proto.evsemodule.DESEControlScheduleFSCH', null, global);
goog.exportSymbol('proto.evsemodule.DiscreteControlDESE', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVACCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVACConnectionStateKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVACPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVConnectionChargingKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVDCCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVDCConnectionStateAKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVDCConnectionStateCKind', null, global);
goog.exportSymbol('proto.evsemodule.ENS_EVDCPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.EVACCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.EVACConnectionStateKind', null, global);
goog.exportSymbol('proto.evsemodule.EVACPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.EVConnectionChargingKind', null, global);
goog.exportSymbol('proto.evsemodule.EVDCCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.EVDCConnectionStateAKind', null, global);
goog.exportSymbol('proto.evsemodule.EVDCConnectionStateCKind', null, global);
goog.exportSymbol('proto.evsemodule.EVDCPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.EVSE', null, global);
goog.exportSymbol('proto.evsemodule.EVSECSG', null, global);
goog.exportSymbol('proto.evsemodule.EVSECapability', null, global);
goog.exportSymbol('proto.evsemodule.EVSECapabilityOverride', null, global);
goog.exportSymbol('proto.evsemodule.EVSECapabilityOverrideProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSECapabilityProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSEControl', null, global);
goog.exportSymbol('proto.evsemodule.EVSEControlProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSECurvePoint', null, global);
goog.exportSymbol('proto.evsemodule.EVSEDiscreteControl', null, global);
goog.exportSymbol('proto.evsemodule.EVSEDiscreteControlProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSEEvent', null, global);
goog.exportSymbol('proto.evsemodule.EVSEEventProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSEFunction', null, global);
goog.exportSymbol('proto.evsemodule.EVSEPoint', null, global);
goog.exportSymbol('proto.evsemodule.EVSEPointStatus', null, global);
goog.exportSymbol('proto.evsemodule.EVSEReading', null, global);
goog.exportSymbol('proto.evsemodule.EVSEReadingDESE', null, global);
goog.exportSymbol('proto.evsemodule.EVSEReadingProfile', null, global);
goog.exportSymbol('proto.evsemodule.EVSEStatus', null, global);
goog.exportSymbol('proto.evsemodule.EVSEStatusProfile', null, global);
goog.exportSymbol('proto.evsemodule.EventAndStatusDEAO', null, global);
goog.exportSymbol('proto.evsemodule.EventAndStatusDEDO', null, global);
goog.exportSymbol('proto.evsemodule.EventAndStatusDEEV', null, global);
goog.exportSymbol('proto.evsemodule.EventAndStatusDESE', null, global);
goog.exportSymbol('proto.evsemodule.Optional_ChargingStateKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVACCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVACConnectionStateKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVACPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVConnectionChargingKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVDCCableCapabilityKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVDCConnectionStateAKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVDCConnectionStateCKind', null, global);
goog.exportSymbol('proto.evsemodule.Optional_EVDCPlugStateKind', null, global);
goog.exportSymbol('proto.evsemodule.ReadingDEAO', null, global);
goog.exportSymbol('proto.evsemodule.ReadingDEDO', null, global);
goog.exportSymbol('proto.evsemodule.ReadingDEEV', null, global);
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
proto.evsemodule.CapabilityConfigurationDEAO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityConfigurationDEAO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityConfigurationDEAO.displayName = 'proto.evsemodule.CapabilityConfigurationDEAO';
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
proto.evsemodule.CapabilityConfigurationDEDO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityConfigurationDEDO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityConfigurationDEDO.displayName = 'proto.evsemodule.CapabilityConfigurationDEDO';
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
proto.evsemodule.CapabilityConfigurationDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityConfigurationDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityConfigurationDESE.displayName = 'proto.evsemodule.CapabilityConfigurationDESE';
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
proto.evsemodule.EVSECapabilityOverride = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSECapabilityOverride.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSECapabilityOverride, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECapabilityOverride.displayName = 'proto.evsemodule.EVSECapabilityOverride';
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
proto.evsemodule.EVSE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSE.displayName = 'proto.evsemodule.EVSE';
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
proto.evsemodule.EVSECapabilityOverrideProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSECapabilityOverrideProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECapabilityOverrideProfile.displayName = 'proto.evsemodule.EVSECapabilityOverrideProfile';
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
proto.evsemodule.CapabilityRatingsZCAB = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityRatingsZCAB, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityRatingsZCAB.displayName = 'proto.evsemodule.CapabilityRatingsZCAB';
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
proto.evsemodule.CapabilityRatingsDEAO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityRatingsDEAO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityRatingsDEAO.displayName = 'proto.evsemodule.CapabilityRatingsDEAO';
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
proto.evsemodule.CapabilityRatingsDEDO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.CapabilityRatingsDEDO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityRatingsDEDO.displayName = 'proto.evsemodule.CapabilityRatingsDEDO';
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
proto.evsemodule.CapabilityRatingsDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.CapabilityRatingsDESE.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.CapabilityRatingsDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.CapabilityRatingsDESE.displayName = 'proto.evsemodule.CapabilityRatingsDESE';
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
proto.evsemodule.EVSECapability = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSECapability.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSECapability, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECapability.displayName = 'proto.evsemodule.EVSECapability';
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
proto.evsemodule.EVSECapabilityProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSECapabilityProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECapabilityProfile.displayName = 'proto.evsemodule.EVSECapabilityProfile';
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
proto.evsemodule.EVSEFunction = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEFunction, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEFunction.displayName = 'proto.evsemodule.EVSEFunction';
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
proto.evsemodule.Optional_ChargingStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_ChargingStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_ChargingStateKind.displayName = 'proto.evsemodule.Optional_ChargingStateKind';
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
proto.evsemodule.EVSEPoint = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEPoint, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEPoint.displayName = 'proto.evsemodule.EVSEPoint';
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
proto.evsemodule.EVSECurvePoint = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSECurvePoint, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECurvePoint.displayName = 'proto.evsemodule.EVSECurvePoint';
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
proto.evsemodule.EVSECSG = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSECSG.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSECSG, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSECSG.displayName = 'proto.evsemodule.EVSECSG';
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
proto.evsemodule.DESEControlScheduleFSCH = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.DESEControlScheduleFSCH, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.DESEControlScheduleFSCH.displayName = 'proto.evsemodule.DESEControlScheduleFSCH';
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
proto.evsemodule.DEEVControlScheduleFSCH = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.DEEVControlScheduleFSCH, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.DEEVControlScheduleFSCH.displayName = 'proto.evsemodule.DEEVControlScheduleFSCH';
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
proto.evsemodule.ControlDEEV = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ControlDEEV, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ControlDEEV.displayName = 'proto.evsemodule.ControlDEEV';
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
proto.evsemodule.ControlDEAO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ControlDEAO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ControlDEAO.displayName = 'proto.evsemodule.ControlDEAO';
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
proto.evsemodule.ControlDEDO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ControlDEDO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ControlDEDO.displayName = 'proto.evsemodule.ControlDEDO';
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
proto.evsemodule.ControlDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ControlDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ControlDESE.displayName = 'proto.evsemodule.ControlDESE';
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
proto.evsemodule.EVSEControl = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSEControl.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSEControl, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEControl.displayName = 'proto.evsemodule.EVSEControl';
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
proto.evsemodule.EVSEControlProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEControlProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEControlProfile.displayName = 'proto.evsemodule.EVSEControlProfile';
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
proto.evsemodule.DiscreteControlDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.DiscreteControlDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.DiscreteControlDESE.displayName = 'proto.evsemodule.DiscreteControlDESE';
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
proto.evsemodule.EVSEDiscreteControl = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSEDiscreteControl.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSEDiscreteControl, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEDiscreteControl.displayName = 'proto.evsemodule.EVSEDiscreteControl';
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
proto.evsemodule.EVSEDiscreteControlProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEDiscreteControlProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEDiscreteControlProfile.displayName = 'proto.evsemodule.EVSEDiscreteControlProfile';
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
proto.evsemodule.EVSEPointStatus = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEPointStatus, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEPointStatus.displayName = 'proto.evsemodule.EVSEPointStatus';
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
proto.evsemodule.Optional_EVACConnectionStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVACConnectionStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVACConnectionStateKind.displayName = 'proto.evsemodule.Optional_EVACConnectionStateKind';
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
proto.evsemodule.ENS_EVACConnectionStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVACConnectionStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVACConnectionStateKind.displayName = 'proto.evsemodule.ENS_EVACConnectionStateKind';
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
proto.evsemodule.Optional_EVACPlugStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVACPlugStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVACPlugStateKind.displayName = 'proto.evsemodule.Optional_EVACPlugStateKind';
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
proto.evsemodule.ENS_EVACPlugStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVACPlugStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVACPlugStateKind.displayName = 'proto.evsemodule.ENS_EVACPlugStateKind';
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
proto.evsemodule.Optional_EVACCableCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVACCableCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVACCableCapabilityKind.displayName = 'proto.evsemodule.Optional_EVACCableCapabilityKind';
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
proto.evsemodule.ENS_EVACCableCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVACCableCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVACCableCapabilityKind.displayName = 'proto.evsemodule.ENS_EVACCableCapabilityKind';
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
proto.evsemodule.Optional_EVConnectionChargingKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVConnectionChargingKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVConnectionChargingKind.displayName = 'proto.evsemodule.Optional_EVConnectionChargingKind';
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
proto.evsemodule.ENS_EVConnectionChargingKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVConnectionChargingKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVConnectionChargingKind.displayName = 'proto.evsemodule.ENS_EVConnectionChargingKind';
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
proto.evsemodule.EventAndStatusDEEV = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EventAndStatusDEEV, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EventAndStatusDEEV.displayName = 'proto.evsemodule.EventAndStatusDEEV';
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
proto.evsemodule.EventAndStatusDEAO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EventAndStatusDEAO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EventAndStatusDEAO.displayName = 'proto.evsemodule.EventAndStatusDEAO';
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
proto.evsemodule.Optional_EVDCCableCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVDCCableCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVDCCableCapabilityKind.displayName = 'proto.evsemodule.Optional_EVDCCableCapabilityKind';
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
proto.evsemodule.ENS_EVDCCableCapabilityKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVDCCableCapabilityKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVDCCableCapabilityKind.displayName = 'proto.evsemodule.ENS_EVDCCableCapabilityKind';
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
proto.evsemodule.Optional_EVDCConnectionStateAKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVDCConnectionStateAKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVDCConnectionStateAKind.displayName = 'proto.evsemodule.Optional_EVDCConnectionStateAKind';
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
proto.evsemodule.ENS_EVDCConnectionStateAKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVDCConnectionStateAKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVDCConnectionStateAKind.displayName = 'proto.evsemodule.ENS_EVDCConnectionStateAKind';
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
proto.evsemodule.Optional_EVDCConnectionStateCKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVDCConnectionStateCKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVDCConnectionStateCKind.displayName = 'proto.evsemodule.Optional_EVDCConnectionStateCKind';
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
proto.evsemodule.ENS_EVDCConnectionStateCKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVDCConnectionStateCKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVDCConnectionStateCKind.displayName = 'proto.evsemodule.ENS_EVDCConnectionStateCKind';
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
proto.evsemodule.Optional_EVDCPlugStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.Optional_EVDCPlugStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.Optional_EVDCPlugStateKind.displayName = 'proto.evsemodule.Optional_EVDCPlugStateKind';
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
proto.evsemodule.ENS_EVDCPlugStateKind = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ENS_EVDCPlugStateKind, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ENS_EVDCPlugStateKind.displayName = 'proto.evsemodule.ENS_EVDCPlugStateKind';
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
proto.evsemodule.EventAndStatusDEDO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EventAndStatusDEDO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EventAndStatusDEDO.displayName = 'proto.evsemodule.EventAndStatusDEDO';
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
proto.evsemodule.EventAndStatusDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EventAndStatusDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EventAndStatusDESE.displayName = 'proto.evsemodule.EventAndStatusDESE';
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
proto.evsemodule.EVSEEvent = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSEEvent.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSEEvent, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEEvent.displayName = 'proto.evsemodule.EVSEEvent';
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
proto.evsemodule.EVSEEventProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEEventProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEEventProfile.displayName = 'proto.evsemodule.EVSEEventProfile';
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
proto.evsemodule.ReadingDEEV = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ReadingDEEV, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ReadingDEEV.displayName = 'proto.evsemodule.ReadingDEEV';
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
proto.evsemodule.ReadingDEAO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ReadingDEAO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ReadingDEAO.displayName = 'proto.evsemodule.ReadingDEAO';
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
proto.evsemodule.ReadingDEDO = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.ReadingDEDO, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.ReadingDEDO.displayName = 'proto.evsemodule.ReadingDEDO';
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
proto.evsemodule.EVSEReadingDESE = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEReadingDESE, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEReadingDESE.displayName = 'proto.evsemodule.EVSEReadingDESE';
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
proto.evsemodule.EVSEReading = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSEReading.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSEReading, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEReading.displayName = 'proto.evsemodule.EVSEReading';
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
proto.evsemodule.EVSEReadingProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEReadingProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEReadingProfile.displayName = 'proto.evsemodule.EVSEReadingProfile';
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
proto.evsemodule.EVSEStatus = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.evsemodule.EVSEStatus.repeatedFields_, null);
};
goog.inherits(proto.evsemodule.EVSEStatus, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEStatus.displayName = 'proto.evsemodule.EVSEStatus';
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
proto.evsemodule.EVSEStatusProfile = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.evsemodule.EVSEStatusProfile, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.evsemodule.EVSEStatusProfile.displayName = 'proto.evsemodule.EVSEStatusProfile';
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
proto.evsemodule.CapabilityConfigurationDEAO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityConfigurationDEAO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityConfigurationDEAO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDEAO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
chaartg: (f = msg.getChaartg()) && commonmodule_commonmodule_pb.ControlING.toObject(includeInstance, f),
chaamax: (f = msg.getChaamax()) && commonmodule_commonmodule_pb.ControlING.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO}
 */
proto.evsemodule.CapabilityConfigurationDEAO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityConfigurationDEAO;
  return proto.evsemodule.CapabilityConfigurationDEAO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityConfigurationDEAO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO}
 */
proto.evsemodule.CapabilityConfigurationDEAO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.ControlING;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlING.deserializeBinaryFromReader);
      msg.setChaartg(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ControlING;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlING.deserializeBinaryFromReader);
      msg.setChaamax(value);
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
proto.evsemodule.CapabilityConfigurationDEAO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityConfigurationDEAO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityConfigurationDEAO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDEAO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getChaartg();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.ControlING.serializeBinaryToWriter
    );
  }
  f = message.getChaamax();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ControlING.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
*/
proto.evsemodule.CapabilityConfigurationDEAO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.ControlING ChaARtg = 3;
 * @return {?proto.commonmodule.ControlING}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.getChaartg = function() {
  return /** @type{?proto.commonmodule.ControlING} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlING, 3));
};


/**
 * @param {?proto.commonmodule.ControlING|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
*/
proto.evsemodule.CapabilityConfigurationDEAO.prototype.setChaartg = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.clearChaartg = function() {
  return this.setChaartg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.hasChaartg = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ControlING ChaAMax = 4;
 * @return {?proto.commonmodule.ControlING}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.getChaamax = function() {
  return /** @type{?proto.commonmodule.ControlING} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlING, 4));
};


/**
 * @param {?proto.commonmodule.ControlING|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
*/
proto.evsemodule.CapabilityConfigurationDEAO.prototype.setChaamax = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDEAO} returns this
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.clearChaamax = function() {
  return this.setChaamax(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDEAO.prototype.hasChaamax = function() {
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
proto.evsemodule.CapabilityConfigurationDEDO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityConfigurationDEDO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityConfigurationDEDO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDEDO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityConfigurationDEDO}
 */
proto.evsemodule.CapabilityConfigurationDEDO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityConfigurationDEDO;
  return proto.evsemodule.CapabilityConfigurationDEDO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityConfigurationDEDO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityConfigurationDEDO}
 */
proto.evsemodule.CapabilityConfigurationDEDO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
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
proto.evsemodule.CapabilityConfigurationDEDO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityConfigurationDEDO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityConfigurationDEDO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDEDO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.CapabilityConfigurationDEDO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDEDO} returns this
*/
proto.evsemodule.CapabilityConfigurationDEDO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDEDO} returns this
 */
proto.evsemodule.CapabilityConfigurationDEDO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDEDO.prototype.hasLogicalnode = function() {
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
proto.evsemodule.CapabilityConfigurationDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityConfigurationDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityConfigurationDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
sourcecapabilityconfiguration: (f = msg.getSourcecapabilityconfiguration()) && commonmodule_commonmodule_pb.SourceCapabilityConfiguration.toObject(includeInstance, f),
capabilityconfigurationdea0: (f = msg.getCapabilityconfigurationdea0()) && proto.evsemodule.CapabilityConfigurationDEAO.toObject(includeInstance, f),
capabilityconfigurationdedo: (f = msg.getCapabilityconfigurationdedo()) && proto.evsemodule.CapabilityConfigurationDEDO.toObject(includeInstance, f),
chapwrrtg: (f = msg.getChapwrrtg()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
chapwrtgt: (f = msg.getChapwrtgt()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
chapwrlim: (f = msg.getChapwrlim()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityConfigurationDESE}
 */
proto.evsemodule.CapabilityConfigurationDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityConfigurationDESE;
  return proto.evsemodule.CapabilityConfigurationDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityConfigurationDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE}
 */
proto.evsemodule.CapabilityConfigurationDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.SourceCapabilityConfiguration;
      reader.readMessage(value,commonmodule_commonmodule_pb.SourceCapabilityConfiguration.deserializeBinaryFromReader);
      msg.setSourcecapabilityconfiguration(value);
      break;
    case 2:
      var value = new proto.evsemodule.CapabilityConfigurationDEAO;
      reader.readMessage(value,proto.evsemodule.CapabilityConfigurationDEAO.deserializeBinaryFromReader);
      msg.setCapabilityconfigurationdea0(value);
      break;
    case 3:
      var value = new proto.evsemodule.CapabilityConfigurationDEDO;
      reader.readMessage(value,proto.evsemodule.CapabilityConfigurationDEDO.deserializeBinaryFromReader);
      msg.setCapabilityconfigurationdedo(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrrtg(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrtgt(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrlim(value);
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
proto.evsemodule.CapabilityConfigurationDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityConfigurationDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityConfigurationDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityConfigurationDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSourcecapabilityconfiguration();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.SourceCapabilityConfiguration.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityconfigurationdea0();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.CapabilityConfigurationDEAO.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityconfigurationdedo();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.CapabilityConfigurationDEDO.serializeBinaryToWriter
    );
  }
  f = message.getChapwrrtg();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getChapwrtgt();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getChapwrlim();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.SourceCapabilityConfiguration sourceCapabilityConfiguration = 1;
 * @return {?proto.commonmodule.SourceCapabilityConfiguration}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getSourcecapabilityconfiguration = function() {
  return /** @type{?proto.commonmodule.SourceCapabilityConfiguration} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SourceCapabilityConfiguration, 1));
};


/**
 * @param {?proto.commonmodule.SourceCapabilityConfiguration|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setSourcecapabilityconfiguration = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearSourcecapabilityconfiguration = function() {
  return this.setSourcecapabilityconfiguration(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasSourcecapabilityconfiguration = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional CapabilityConfigurationDEAO capabilityConfigurationDEA0 = 2;
 * @return {?proto.evsemodule.CapabilityConfigurationDEAO}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getCapabilityconfigurationdea0 = function() {
  return /** @type{?proto.evsemodule.CapabilityConfigurationDEAO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.CapabilityConfigurationDEAO, 2));
};


/**
 * @param {?proto.evsemodule.CapabilityConfigurationDEAO|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setCapabilityconfigurationdea0 = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearCapabilityconfigurationdea0 = function() {
  return this.setCapabilityconfigurationdea0(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasCapabilityconfigurationdea0 = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional CapabilityConfigurationDEDO capabilityConfigurationDEDO = 3;
 * @return {?proto.evsemodule.CapabilityConfigurationDEDO}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getCapabilityconfigurationdedo = function() {
  return /** @type{?proto.evsemodule.CapabilityConfigurationDEDO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.CapabilityConfigurationDEDO, 3));
};


/**
 * @param {?proto.evsemodule.CapabilityConfigurationDEDO|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setCapabilityconfigurationdedo = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearCapabilityconfigurationdedo = function() {
  return this.setCapabilityconfigurationdedo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasCapabilityconfigurationdedo = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ASG ChaPwrRtg = 4;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getChapwrrtg = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 4));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setChapwrrtg = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearChapwrrtg = function() {
  return this.setChapwrrtg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasChapwrrtg = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.ASG ChaPwrTgt = 5;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getChapwrtgt = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 5));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setChapwrtgt = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearChapwrtgt = function() {
  return this.setChapwrtgt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasChapwrtgt = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.ASG ChaPwrLim = 6;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.getChapwrlim = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 6));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
*/
proto.evsemodule.CapabilityConfigurationDESE.prototype.setChapwrlim = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityConfigurationDESE} returns this
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.clearChapwrlim = function() {
  return this.setChapwrlim(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityConfigurationDESE.prototype.hasChapwrlim = function() {
  return jspb.Message.getField(this, 6) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSECapabilityOverride.repeatedFields_ = [2];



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
proto.evsemodule.EVSECapabilityOverride.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECapabilityOverride.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECapabilityOverride} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityOverride.toObject = function(includeInstance, msg) {
  var f, obj = {
nameplatevalue: (f = msg.getNameplatevalue()) && commonmodule_commonmodule_pb.NameplateValue.toObject(includeInstance, f),
capabilityconfigurationdeseList: jspb.Message.toObjectList(msg.getCapabilityconfigurationdeseList(),
    proto.evsemodule.CapabilityConfigurationDESE.toObject, includeInstance)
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
 * @return {!proto.evsemodule.EVSECapabilityOverride}
 */
proto.evsemodule.EVSECapabilityOverride.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECapabilityOverride;
  return proto.evsemodule.EVSECapabilityOverride.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECapabilityOverride} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECapabilityOverride}
 */
proto.evsemodule.EVSECapabilityOverride.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.NameplateValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.NameplateValue.deserializeBinaryFromReader);
      msg.setNameplatevalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.CapabilityConfigurationDESE;
      reader.readMessage(value,proto.evsemodule.CapabilityConfigurationDESE.deserializeBinaryFromReader);
      msg.addCapabilityconfigurationdese(value);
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
proto.evsemodule.EVSECapabilityOverride.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECapabilityOverride.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECapabilityOverride} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityOverride.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNameplatevalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.NameplateValue.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityconfigurationdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.CapabilityConfigurationDESE.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.NameplateValue nameplateValue = 1;
 * @return {?proto.commonmodule.NameplateValue}
 */
proto.evsemodule.EVSECapabilityOverride.prototype.getNameplatevalue = function() {
  return /** @type{?proto.commonmodule.NameplateValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.NameplateValue, 1));
};


/**
 * @param {?proto.commonmodule.NameplateValue|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityOverride} returns this
*/
proto.evsemodule.EVSECapabilityOverride.prototype.setNameplatevalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityOverride} returns this
 */
proto.evsemodule.EVSECapabilityOverride.prototype.clearNameplatevalue = function() {
  return this.setNameplatevalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityOverride.prototype.hasNameplatevalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated CapabilityConfigurationDESE capabilityConfigurationDESE = 2;
 * @return {!Array<!proto.evsemodule.CapabilityConfigurationDESE>}
 */
proto.evsemodule.EVSECapabilityOverride.prototype.getCapabilityconfigurationdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.CapabilityConfigurationDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.CapabilityConfigurationDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.CapabilityConfigurationDESE>} value
 * @return {!proto.evsemodule.EVSECapabilityOverride} returns this
*/
proto.evsemodule.EVSECapabilityOverride.prototype.setCapabilityconfigurationdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.CapabilityConfigurationDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.CapabilityConfigurationDESE}
 */
proto.evsemodule.EVSECapabilityOverride.prototype.addCapabilityconfigurationdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.CapabilityConfigurationDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSECapabilityOverride} returns this
 */
proto.evsemodule.EVSECapabilityOverride.prototype.clearCapabilityconfigurationdeseList = function() {
  return this.setCapabilityconfigurationdeseList([]);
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
proto.evsemodule.EVSE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSE.toObject = function(includeInstance, msg) {
  var f, obj = {
conductingequipment: (f = msg.getConductingequipment()) && commonmodule_commonmodule_pb.ConductingEquipment.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSE;
  return proto.evsemodule.EVSE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ConductingEquipment;
      reader.readMessage(value,commonmodule_commonmodule_pb.ConductingEquipment.deserializeBinaryFromReader);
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
proto.evsemodule.EVSE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getConductingequipment();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ConductingEquipment.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ConductingEquipment conductingEquipment = 1;
 * @return {?proto.commonmodule.ConductingEquipment}
 */
proto.evsemodule.EVSE.prototype.getConductingequipment = function() {
  return /** @type{?proto.commonmodule.ConductingEquipment} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ConductingEquipment, 1));
};


/**
 * @param {?proto.commonmodule.ConductingEquipment|undefined} value
 * @return {!proto.evsemodule.EVSE} returns this
*/
proto.evsemodule.EVSE.prototype.setConductingequipment = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSE} returns this
 */
proto.evsemodule.EVSE.prototype.clearConductingequipment = function() {
  return this.setConductingequipment(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSE.prototype.hasConductingequipment = function() {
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
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECapabilityOverrideProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECapabilityOverrideProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityOverrideProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
capabilitymessageinfo: (f = msg.getCapabilitymessageinfo()) && commonmodule_commonmodule_pb.CapabilityMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsecapabilityoverride: (f = msg.getEvsecapabilityoverride()) && proto.evsemodule.EVSECapabilityOverride.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECapabilityOverrideProfile;
  return proto.evsemodule.EVSECapabilityOverrideProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECapabilityOverrideProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.CapabilityMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.CapabilityMessageInfo.deserializeBinaryFromReader);
      msg.setCapabilitymessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSECapabilityOverride;
      reader.readMessage(value,proto.evsemodule.EVSECapabilityOverride.deserializeBinaryFromReader);
      msg.setEvsecapabilityoverride(value);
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
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECapabilityOverrideProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECapabilityOverrideProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityOverrideProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCapabilitymessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.CapabilityMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsecapabilityoverride();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSECapabilityOverride.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.CapabilityMessageInfo capabilityMessageInfo = 1;
 * @return {?proto.commonmodule.CapabilityMessageInfo}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.getCapabilitymessageinfo = function() {
  return /** @type{?proto.commonmodule.CapabilityMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.CapabilityMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.CapabilityMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
*/
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.setCapabilitymessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.clearCapabilitymessageinfo = function() {
  return this.setCapabilitymessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.hasCapabilitymessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
*/
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSECapabilityOverride evseCapabilityOverride = 3;
 * @return {?proto.evsemodule.EVSECapabilityOverride}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.getEvsecapabilityoverride = function() {
  return /** @type{?proto.evsemodule.EVSECapabilityOverride} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSECapabilityOverride, 3));
};


/**
 * @param {?proto.evsemodule.EVSECapabilityOverride|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
*/
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.setEvsecapabilityoverride = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityOverrideProfile} returns this
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.clearEvsecapabilityoverride = function() {
  return this.setEvsecapabilityoverride(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityOverrideProfile.prototype.hasEvsecapabilityoverride = function() {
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
proto.evsemodule.CapabilityRatingsZCAB.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityRatingsZCAB.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityRatingsZCAB} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsZCAB.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
artg: (f = msg.getArtg()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
ovlmaxpct: (f = msg.getOvlmaxpct()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
ovlmaxtm: (f = msg.getOvlmaxtm()) && commonmodule_commonmodule_pb.ControlING.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityRatingsZCAB}
 */
proto.evsemodule.CapabilityRatingsZCAB.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityRatingsZCAB;
  return proto.evsemodule.CapabilityRatingsZCAB.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityRatingsZCAB} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityRatingsZCAB}
 */
proto.evsemodule.CapabilityRatingsZCAB.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setArtg(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setOvlmaxpct(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ControlING;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlING.deserializeBinaryFromReader);
      msg.setOvlmaxtm(value);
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
proto.evsemodule.CapabilityRatingsZCAB.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityRatingsZCAB.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityRatingsZCAB} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsZCAB.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getArtg();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getOvlmaxpct();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getOvlmaxtm();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ControlING.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
*/
proto.evsemodule.CapabilityRatingsZCAB.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.ASG ARtg = 2;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.getArtg = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 2));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
*/
proto.evsemodule.CapabilityRatingsZCAB.prototype.setArtg = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.clearArtg = function() {
  return this.setArtg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.hasArtg = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional commonmodule.ASG OvlMaxPct = 3;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.getOvlmaxpct = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 3));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
*/
proto.evsemodule.CapabilityRatingsZCAB.prototype.setOvlmaxpct = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.clearOvlmaxpct = function() {
  return this.setOvlmaxpct(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.hasOvlmaxpct = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ControlING OvlMaxTm = 4;
 * @return {?proto.commonmodule.ControlING}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.getOvlmaxtm = function() {
  return /** @type{?proto.commonmodule.ControlING} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlING, 4));
};


/**
 * @param {?proto.commonmodule.ControlING|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
*/
proto.evsemodule.CapabilityRatingsZCAB.prototype.setOvlmaxtm = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsZCAB} returns this
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.clearOvlmaxtm = function() {
  return this.setOvlmaxtm(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsZCAB.prototype.hasOvlmaxtm = function() {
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
proto.evsemodule.CapabilityRatingsDEAO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityRatingsDEAO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityRatingsDEAO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDEAO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
chaartg: (f = msg.getChaartg()) && commonmodule_commonmodule_pb.ControlING.toObject(includeInstance, f),
chaamax: (f = msg.getChaamax()) && commonmodule_commonmodule_pb.ControlING.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityRatingsDEAO}
 */
proto.evsemodule.CapabilityRatingsDEAO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityRatingsDEAO;
  return proto.evsemodule.CapabilityRatingsDEAO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityRatingsDEAO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityRatingsDEAO}
 */
proto.evsemodule.CapabilityRatingsDEAO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.ControlING;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlING.deserializeBinaryFromReader);
      msg.setChaartg(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ControlING;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlING.deserializeBinaryFromReader);
      msg.setChaamax(value);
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
proto.evsemodule.CapabilityRatingsDEAO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityRatingsDEAO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityRatingsDEAO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDEAO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getChaartg();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.ControlING.serializeBinaryToWriter
    );
  }
  f = message.getChaamax();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ControlING.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
*/
proto.evsemodule.CapabilityRatingsDEAO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.ControlING ChaARtg = 3;
 * @return {?proto.commonmodule.ControlING}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.getChaartg = function() {
  return /** @type{?proto.commonmodule.ControlING} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlING, 3));
};


/**
 * @param {?proto.commonmodule.ControlING|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
*/
proto.evsemodule.CapabilityRatingsDEAO.prototype.setChaartg = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.clearChaartg = function() {
  return this.setChaartg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.hasChaartg = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ControlING ChaAMax = 4;
 * @return {?proto.commonmodule.ControlING}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.getChaamax = function() {
  return /** @type{?proto.commonmodule.ControlING} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlING, 4));
};


/**
 * @param {?proto.commonmodule.ControlING|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
*/
proto.evsemodule.CapabilityRatingsDEAO.prototype.setChaamax = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDEAO} returns this
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.clearChaamax = function() {
  return this.setChaamax(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDEAO.prototype.hasChaamax = function() {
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
proto.evsemodule.CapabilityRatingsDEDO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityRatingsDEDO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityRatingsDEDO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDEDO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityRatingsDEDO}
 */
proto.evsemodule.CapabilityRatingsDEDO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityRatingsDEDO;
  return proto.evsemodule.CapabilityRatingsDEDO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityRatingsDEDO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityRatingsDEDO}
 */
proto.evsemodule.CapabilityRatingsDEDO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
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
proto.evsemodule.CapabilityRatingsDEDO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityRatingsDEDO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityRatingsDEDO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDEDO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.CapabilityRatingsDEDO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDEDO} returns this
*/
proto.evsemodule.CapabilityRatingsDEDO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDEDO} returns this
 */
proto.evsemodule.CapabilityRatingsDEDO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDEDO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.CapabilityRatingsDESE.repeatedFields_ = [2,3];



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
proto.evsemodule.CapabilityRatingsDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.CapabilityRatingsDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.CapabilityRatingsDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
sourcecapabilityratings: (f = msg.getSourcecapabilityratings()) && commonmodule_commonmodule_pb.SourceCapabilityRatings.toObject(includeInstance, f),
capabilityratingsdeaoList: jspb.Message.toObjectList(msg.getCapabilityratingsdeaoList(),
    proto.evsemodule.CapabilityRatingsDEAO.toObject, includeInstance),
capabilityratingsdedoList: jspb.Message.toObjectList(msg.getCapabilityratingsdedoList(),
    proto.evsemodule.CapabilityRatingsDEDO.toObject, includeInstance),
chapwrrtg: (f = msg.getChapwrrtg()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
chapwrtgt: (f = msg.getChapwrtgt()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
chapwrlim: (f = msg.getChapwrlim()) && commonmodule_commonmodule_pb.ASG.toObject(includeInstance, f),
conntypdc: (f = msg.getConntypdc()) && commonmodule_commonmodule_pb.SPG.toObject(includeInstance, f),
conntypphs1: (f = msg.getConntypphs1()) && commonmodule_commonmodule_pb.SPG.toObject(includeInstance, f),
conntypphs2: (f = msg.getConntypphs2()) && commonmodule_commonmodule_pb.SPG.toObject(includeInstance, f),
conntypphs3: (f = msg.getConntypphs3()) && commonmodule_commonmodule_pb.SPG.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.CapabilityRatingsDESE}
 */
proto.evsemodule.CapabilityRatingsDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.CapabilityRatingsDESE;
  return proto.evsemodule.CapabilityRatingsDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.CapabilityRatingsDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.CapabilityRatingsDESE}
 */
proto.evsemodule.CapabilityRatingsDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.SourceCapabilityRatings;
      reader.readMessage(value,commonmodule_commonmodule_pb.SourceCapabilityRatings.deserializeBinaryFromReader);
      msg.setSourcecapabilityratings(value);
      break;
    case 2:
      var value = new proto.evsemodule.CapabilityRatingsDEAO;
      reader.readMessage(value,proto.evsemodule.CapabilityRatingsDEAO.deserializeBinaryFromReader);
      msg.addCapabilityratingsdeao(value);
      break;
    case 3:
      var value = new proto.evsemodule.CapabilityRatingsDEDO;
      reader.readMessage(value,proto.evsemodule.CapabilityRatingsDEDO.deserializeBinaryFromReader);
      msg.addCapabilityratingsdedo(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrrtg(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrtgt(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.ASG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ASG.deserializeBinaryFromReader);
      msg.setChapwrlim(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.SPG;
      reader.readMessage(value,commonmodule_commonmodule_pb.SPG.deserializeBinaryFromReader);
      msg.setConntypdc(value);
      break;
    case 8:
      var value = new commonmodule_commonmodule_pb.SPG;
      reader.readMessage(value,commonmodule_commonmodule_pb.SPG.deserializeBinaryFromReader);
      msg.setConntypphs1(value);
      break;
    case 9:
      var value = new commonmodule_commonmodule_pb.SPG;
      reader.readMessage(value,commonmodule_commonmodule_pb.SPG.deserializeBinaryFromReader);
      msg.setConntypphs2(value);
      break;
    case 10:
      var value = new commonmodule_commonmodule_pb.SPG;
      reader.readMessage(value,commonmodule_commonmodule_pb.SPG.deserializeBinaryFromReader);
      msg.setConntypphs3(value);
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
proto.evsemodule.CapabilityRatingsDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.CapabilityRatingsDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.CapabilityRatingsDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.CapabilityRatingsDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSourcecapabilityratings();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.SourceCapabilityRatings.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityratingsdeaoList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.CapabilityRatingsDEAO.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityratingsdedoList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      proto.evsemodule.CapabilityRatingsDEDO.serializeBinaryToWriter
    );
  }
  f = message.getChapwrrtg();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getChapwrtgt();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getChapwrlim();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.ASG.serializeBinaryToWriter
    );
  }
  f = message.getConntypdc();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.SPG.serializeBinaryToWriter
    );
  }
  f = message.getConntypphs1();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      commonmodule_commonmodule_pb.SPG.serializeBinaryToWriter
    );
  }
  f = message.getConntypphs2();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      commonmodule_commonmodule_pb.SPG.serializeBinaryToWriter
    );
  }
  f = message.getConntypphs3();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      commonmodule_commonmodule_pb.SPG.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.SourceCapabilityRatings sourceCapabilityRatings = 1;
 * @return {?proto.commonmodule.SourceCapabilityRatings}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getSourcecapabilityratings = function() {
  return /** @type{?proto.commonmodule.SourceCapabilityRatings} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SourceCapabilityRatings, 1));
};


/**
 * @param {?proto.commonmodule.SourceCapabilityRatings|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setSourcecapabilityratings = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearSourcecapabilityratings = function() {
  return this.setSourcecapabilityratings(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasSourcecapabilityratings = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated CapabilityRatingsDEAO capabilityRatingsDEAO = 2;
 * @return {!Array<!proto.evsemodule.CapabilityRatingsDEAO>}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getCapabilityratingsdeaoList = function() {
  return /** @type{!Array<!proto.evsemodule.CapabilityRatingsDEAO>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.CapabilityRatingsDEAO, 2));
};


/**
 * @param {!Array<!proto.evsemodule.CapabilityRatingsDEAO>} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setCapabilityratingsdeaoList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.CapabilityRatingsDEAO=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.CapabilityRatingsDEAO}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.addCapabilityratingsdeao = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.CapabilityRatingsDEAO, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearCapabilityratingsdeaoList = function() {
  return this.setCapabilityratingsdeaoList([]);
};


/**
 * repeated CapabilityRatingsDEDO capabilityRatingsDEDO = 3;
 * @return {!Array<!proto.evsemodule.CapabilityRatingsDEDO>}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getCapabilityratingsdedoList = function() {
  return /** @type{!Array<!proto.evsemodule.CapabilityRatingsDEDO>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.CapabilityRatingsDEDO, 3));
};


/**
 * @param {!Array<!proto.evsemodule.CapabilityRatingsDEDO>} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setCapabilityratingsdedoList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.evsemodule.CapabilityRatingsDEDO=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.CapabilityRatingsDEDO}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.addCapabilityratingsdedo = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.evsemodule.CapabilityRatingsDEDO, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearCapabilityratingsdedoList = function() {
  return this.setCapabilityratingsdedoList([]);
};


/**
 * optional commonmodule.ASG ChaPwrRtg = 4;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getChapwrrtg = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 4));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setChapwrrtg = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearChapwrrtg = function() {
  return this.setChapwrrtg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasChapwrrtg = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.ASG ChaPwrTgt = 5;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getChapwrtgt = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 5));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setChapwrtgt = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearChapwrtgt = function() {
  return this.setChapwrtgt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasChapwrtgt = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.ASG ChaPwrLim = 6;
 * @return {?proto.commonmodule.ASG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getChapwrlim = function() {
  return /** @type{?proto.commonmodule.ASG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ASG, 6));
};


/**
 * @param {?proto.commonmodule.ASG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setChapwrlim = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearChapwrlim = function() {
  return this.setChapwrlim(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasChapwrlim = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional commonmodule.SPG ConnTypDC = 7;
 * @return {?proto.commonmodule.SPG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getConntypdc = function() {
  return /** @type{?proto.commonmodule.SPG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SPG, 7));
};


/**
 * @param {?proto.commonmodule.SPG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setConntypdc = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearConntypdc = function() {
  return this.setConntypdc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasConntypdc = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional commonmodule.SPG ConnTypPhs1 = 8;
 * @return {?proto.commonmodule.SPG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getConntypphs1 = function() {
  return /** @type{?proto.commonmodule.SPG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SPG, 8));
};


/**
 * @param {?proto.commonmodule.SPG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setConntypphs1 = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearConntypphs1 = function() {
  return this.setConntypphs1(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasConntypphs1 = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional commonmodule.SPG ConnTypPhs2 = 9;
 * @return {?proto.commonmodule.SPG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getConntypphs2 = function() {
  return /** @type{?proto.commonmodule.SPG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SPG, 9));
};


/**
 * @param {?proto.commonmodule.SPG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setConntypphs2 = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearConntypphs2 = function() {
  return this.setConntypphs2(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasConntypphs2 = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional commonmodule.SPG ConnTypPhs3 = 10;
 * @return {?proto.commonmodule.SPG}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.getConntypphs3 = function() {
  return /** @type{?proto.commonmodule.SPG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SPG, 10));
};


/**
 * @param {?proto.commonmodule.SPG|undefined} value
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
*/
proto.evsemodule.CapabilityRatingsDESE.prototype.setConntypphs3 = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.CapabilityRatingsDESE} returns this
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.clearConntypphs3 = function() {
  return this.setConntypphs3(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.CapabilityRatingsDESE.prototype.hasConntypphs3 = function() {
  return jspb.Message.getField(this, 10) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSECapability.repeatedFields_ = [2,3];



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
proto.evsemodule.EVSECapability.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECapability.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECapability} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapability.toObject = function(includeInstance, msg) {
  var f, obj = {
nameplatevalue: (f = msg.getNameplatevalue()) && commonmodule_commonmodule_pb.NameplateValue.toObject(includeInstance, f),
capabilityratingsdeseList: jspb.Message.toObjectList(msg.getCapabilityratingsdeseList(),
    proto.evsemodule.CapabilityRatingsDESE.toObject, includeInstance),
capabilityconfigurationdeseList: jspb.Message.toObjectList(msg.getCapabilityconfigurationdeseList(),
    proto.evsemodule.CapabilityConfigurationDESE.toObject, includeInstance),
capabilityratingszcab: (f = msg.getCapabilityratingszcab()) && proto.evsemodule.CapabilityRatingsZCAB.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSECapability}
 */
proto.evsemodule.EVSECapability.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECapability;
  return proto.evsemodule.EVSECapability.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECapability} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECapability}
 */
proto.evsemodule.EVSECapability.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.NameplateValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.NameplateValue.deserializeBinaryFromReader);
      msg.setNameplatevalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.CapabilityRatingsDESE;
      reader.readMessage(value,proto.evsemodule.CapabilityRatingsDESE.deserializeBinaryFromReader);
      msg.addCapabilityratingsdese(value);
      break;
    case 3:
      var value = new proto.evsemodule.CapabilityConfigurationDESE;
      reader.readMessage(value,proto.evsemodule.CapabilityConfigurationDESE.deserializeBinaryFromReader);
      msg.addCapabilityconfigurationdese(value);
      break;
    case 4:
      var value = new proto.evsemodule.CapabilityRatingsZCAB;
      reader.readMessage(value,proto.evsemodule.CapabilityRatingsZCAB.deserializeBinaryFromReader);
      msg.setCapabilityratingszcab(value);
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
proto.evsemodule.EVSECapability.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECapability.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECapability} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapability.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNameplatevalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.NameplateValue.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityratingsdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.CapabilityRatingsDESE.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityconfigurationdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      proto.evsemodule.CapabilityConfigurationDESE.serializeBinaryToWriter
    );
  }
  f = message.getCapabilityratingszcab();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.evsemodule.CapabilityRatingsZCAB.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.NameplateValue nameplateValue = 1;
 * @return {?proto.commonmodule.NameplateValue}
 */
proto.evsemodule.EVSECapability.prototype.getNameplatevalue = function() {
  return /** @type{?proto.commonmodule.NameplateValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.NameplateValue, 1));
};


/**
 * @param {?proto.commonmodule.NameplateValue|undefined} value
 * @return {!proto.evsemodule.EVSECapability} returns this
*/
proto.evsemodule.EVSECapability.prototype.setNameplatevalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapability} returns this
 */
proto.evsemodule.EVSECapability.prototype.clearNameplatevalue = function() {
  return this.setNameplatevalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapability.prototype.hasNameplatevalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated CapabilityRatingsDESE capabilityRatingsDESE = 2;
 * @return {!Array<!proto.evsemodule.CapabilityRatingsDESE>}
 */
proto.evsemodule.EVSECapability.prototype.getCapabilityratingsdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.CapabilityRatingsDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.CapabilityRatingsDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.CapabilityRatingsDESE>} value
 * @return {!proto.evsemodule.EVSECapability} returns this
*/
proto.evsemodule.EVSECapability.prototype.setCapabilityratingsdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.CapabilityRatingsDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.CapabilityRatingsDESE}
 */
proto.evsemodule.EVSECapability.prototype.addCapabilityratingsdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.CapabilityRatingsDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSECapability} returns this
 */
proto.evsemodule.EVSECapability.prototype.clearCapabilityratingsdeseList = function() {
  return this.setCapabilityratingsdeseList([]);
};


/**
 * repeated CapabilityConfigurationDESE capabilityConfigurationDESE = 3;
 * @return {!Array<!proto.evsemodule.CapabilityConfigurationDESE>}
 */
proto.evsemodule.EVSECapability.prototype.getCapabilityconfigurationdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.CapabilityConfigurationDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.CapabilityConfigurationDESE, 3));
};


/**
 * @param {!Array<!proto.evsemodule.CapabilityConfigurationDESE>} value
 * @return {!proto.evsemodule.EVSECapability} returns this
*/
proto.evsemodule.EVSECapability.prototype.setCapabilityconfigurationdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.evsemodule.CapabilityConfigurationDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.CapabilityConfigurationDESE}
 */
proto.evsemodule.EVSECapability.prototype.addCapabilityconfigurationdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.evsemodule.CapabilityConfigurationDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSECapability} returns this
 */
proto.evsemodule.EVSECapability.prototype.clearCapabilityconfigurationdeseList = function() {
  return this.setCapabilityconfigurationdeseList([]);
};


/**
 * optional CapabilityRatingsZCAB capabilityRatingsZCAB = 4;
 * @return {?proto.evsemodule.CapabilityRatingsZCAB}
 */
proto.evsemodule.EVSECapability.prototype.getCapabilityratingszcab = function() {
  return /** @type{?proto.evsemodule.CapabilityRatingsZCAB} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.CapabilityRatingsZCAB, 4));
};


/**
 * @param {?proto.evsemodule.CapabilityRatingsZCAB|undefined} value
 * @return {!proto.evsemodule.EVSECapability} returns this
*/
proto.evsemodule.EVSECapability.prototype.setCapabilityratingszcab = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapability} returns this
 */
proto.evsemodule.EVSECapability.prototype.clearCapabilityratingszcab = function() {
  return this.setCapabilityratingszcab(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapability.prototype.hasCapabilityratingszcab = function() {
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
proto.evsemodule.EVSECapabilityProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECapabilityProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECapabilityProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
capabilitymessageinfo: (f = msg.getCapabilitymessageinfo()) && commonmodule_commonmodule_pb.CapabilityMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsecapability: (f = msg.getEvsecapability()) && proto.evsemodule.EVSECapability.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSECapabilityProfile}
 */
proto.evsemodule.EVSECapabilityProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECapabilityProfile;
  return proto.evsemodule.EVSECapabilityProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECapabilityProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECapabilityProfile}
 */
proto.evsemodule.EVSECapabilityProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.CapabilityMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.CapabilityMessageInfo.deserializeBinaryFromReader);
      msg.setCapabilitymessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSECapability;
      reader.readMessage(value,proto.evsemodule.EVSECapability.deserializeBinaryFromReader);
      msg.setEvsecapability(value);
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
proto.evsemodule.EVSECapabilityProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECapabilityProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECapabilityProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECapabilityProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCapabilitymessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.CapabilityMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsecapability();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSECapability.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.CapabilityMessageInfo capabilityMessageInfo = 1;
 * @return {?proto.commonmodule.CapabilityMessageInfo}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.getCapabilitymessageinfo = function() {
  return /** @type{?proto.commonmodule.CapabilityMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.CapabilityMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.CapabilityMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
*/
proto.evsemodule.EVSECapabilityProfile.prototype.setCapabilitymessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
 */
proto.evsemodule.EVSECapabilityProfile.prototype.clearCapabilitymessageinfo = function() {
  return this.setCapabilitymessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.hasCapabilitymessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
*/
proto.evsemodule.EVSECapabilityProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
 */
proto.evsemodule.EVSECapabilityProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSECapability evseCapability = 3;
 * @return {?proto.evsemodule.EVSECapability}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.getEvsecapability = function() {
  return /** @type{?proto.evsemodule.EVSECapability} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSECapability, 3));
};


/**
 * @param {?proto.evsemodule.EVSECapability|undefined} value
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
*/
proto.evsemodule.EVSECapabilityProfile.prototype.setEvsecapability = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECapabilityProfile} returns this
 */
proto.evsemodule.EVSECapabilityProfile.prototype.clearEvsecapability = function() {
  return this.setEvsecapability(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECapabilityProfile.prototype.hasEvsecapability = function() {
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
proto.evsemodule.EVSEFunction.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEFunction.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEFunction} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEFunction.toObject = function(includeInstance, msg) {
  var f, obj = {
capacityfirming: (f = msg.getCapacityfirming()) && commonmodule_commonmodule_pb.CapacityFirming.toObject(includeInstance, f),
frequencyregulation: (f = msg.getFrequencyregulation()) && commonmodule_commonmodule_pb.FrequencyRegulation.toObject(includeInstance, f),
peakshaving: (f = msg.getPeakshaving()) && commonmodule_commonmodule_pb.PeakShaving.toObject(includeInstance, f),
soclimit: (f = msg.getSoclimit()) && commonmodule_commonmodule_pb.SocLimit.toObject(includeInstance, f),
socmanagement: (f = msg.getSocmanagement()) && commonmodule_commonmodule_pb.SOCManagement.toObject(includeInstance, f),
voltagedroop: (f = msg.getVoltagedroop()) && commonmodule_commonmodule_pb.VoltageDroop.toObject(includeInstance, f),
voltagepi: (f = msg.getVoltagepi()) && commonmodule_commonmodule_pb.VoltagePI.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEFunction}
 */
proto.evsemodule.EVSEFunction.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEFunction;
  return proto.evsemodule.EVSEFunction.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEFunction} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEFunction}
 */
proto.evsemodule.EVSEFunction.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.CapacityFirming;
      reader.readMessage(value,commonmodule_commonmodule_pb.CapacityFirming.deserializeBinaryFromReader);
      msg.setCapacityfirming(value);
      break;
    case 2:
      var value = new commonmodule_commonmodule_pb.FrequencyRegulation;
      reader.readMessage(value,commonmodule_commonmodule_pb.FrequencyRegulation.deserializeBinaryFromReader);
      msg.setFrequencyregulation(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.PeakShaving;
      reader.readMessage(value,commonmodule_commonmodule_pb.PeakShaving.deserializeBinaryFromReader);
      msg.setPeakshaving(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.SocLimit;
      reader.readMessage(value,commonmodule_commonmodule_pb.SocLimit.deserializeBinaryFromReader);
      msg.setSoclimit(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.SOCManagement;
      reader.readMessage(value,commonmodule_commonmodule_pb.SOCManagement.deserializeBinaryFromReader);
      msg.setSocmanagement(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.VoltageDroop;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltageDroop.deserializeBinaryFromReader);
      msg.setVoltagedroop(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.VoltagePI;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltagePI.deserializeBinaryFromReader);
      msg.setVoltagepi(value);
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
proto.evsemodule.EVSEFunction.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEFunction.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEFunction} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEFunction.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCapacityfirming();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.CapacityFirming.serializeBinaryToWriter
    );
  }
  f = message.getFrequencyregulation();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      commonmodule_commonmodule_pb.FrequencyRegulation.serializeBinaryToWriter
    );
  }
  f = message.getPeakshaving();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.PeakShaving.serializeBinaryToWriter
    );
  }
  f = message.getSoclimit();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.SocLimit.serializeBinaryToWriter
    );
  }
  f = message.getSocmanagement();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.SOCManagement.serializeBinaryToWriter
    );
  }
  f = message.getVoltagedroop();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.VoltageDroop.serializeBinaryToWriter
    );
  }
  f = message.getVoltagepi();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.VoltagePI.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.CapacityFirming capacityFirming = 1;
 * @return {?proto.commonmodule.CapacityFirming}
 */
proto.evsemodule.EVSEFunction.prototype.getCapacityfirming = function() {
  return /** @type{?proto.commonmodule.CapacityFirming} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.CapacityFirming, 1));
};


/**
 * @param {?proto.commonmodule.CapacityFirming|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setCapacityfirming = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearCapacityfirming = function() {
  return this.setCapacityfirming(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasCapacityfirming = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.FrequencyRegulation frequencyRegulation = 2;
 * @return {?proto.commonmodule.FrequencyRegulation}
 */
proto.evsemodule.EVSEFunction.prototype.getFrequencyregulation = function() {
  return /** @type{?proto.commonmodule.FrequencyRegulation} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.FrequencyRegulation, 2));
};


/**
 * @param {?proto.commonmodule.FrequencyRegulation|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setFrequencyregulation = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearFrequencyregulation = function() {
  return this.setFrequencyregulation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasFrequencyregulation = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional commonmodule.PeakShaving peakShaving = 3;
 * @return {?proto.commonmodule.PeakShaving}
 */
proto.evsemodule.EVSEFunction.prototype.getPeakshaving = function() {
  return /** @type{?proto.commonmodule.PeakShaving} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.PeakShaving, 3));
};


/**
 * @param {?proto.commonmodule.PeakShaving|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setPeakshaving = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearPeakshaving = function() {
  return this.setPeakshaving(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasPeakshaving = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.SocLimit socLimit = 4;
 * @return {?proto.commonmodule.SocLimit}
 */
proto.evsemodule.EVSEFunction.prototype.getSoclimit = function() {
  return /** @type{?proto.commonmodule.SocLimit} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SocLimit, 4));
};


/**
 * @param {?proto.commonmodule.SocLimit|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setSoclimit = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearSoclimit = function() {
  return this.setSoclimit(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasSoclimit = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.SOCManagement socManagement = 5;
 * @return {?proto.commonmodule.SOCManagement}
 */
proto.evsemodule.EVSEFunction.prototype.getSocmanagement = function() {
  return /** @type{?proto.commonmodule.SOCManagement} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.SOCManagement, 5));
};


/**
 * @param {?proto.commonmodule.SOCManagement|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setSocmanagement = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearSocmanagement = function() {
  return this.setSocmanagement(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasSocmanagement = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.VoltageDroop voltageDroop = 6;
 * @return {?proto.commonmodule.VoltageDroop}
 */
proto.evsemodule.EVSEFunction.prototype.getVoltagedroop = function() {
  return /** @type{?proto.commonmodule.VoltageDroop} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltageDroop, 6));
};


/**
 * @param {?proto.commonmodule.VoltageDroop|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setVoltagedroop = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearVoltagedroop = function() {
  return this.setVoltagedroop(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasVoltagedroop = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional commonmodule.VoltagePI voltagePI = 7;
 * @return {?proto.commonmodule.VoltagePI}
 */
proto.evsemodule.EVSEFunction.prototype.getVoltagepi = function() {
  return /** @type{?proto.commonmodule.VoltagePI} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltagePI, 7));
};


/**
 * @param {?proto.commonmodule.VoltagePI|undefined} value
 * @return {!proto.evsemodule.EVSEFunction} returns this
*/
proto.evsemodule.EVSEFunction.prototype.setVoltagepi = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEFunction} returns this
 */
proto.evsemodule.EVSEFunction.prototype.clearVoltagepi = function() {
  return this.setVoltagepi(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEFunction.prototype.hasVoltagepi = function() {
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
proto.evsemodule.Optional_ChargingStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_ChargingStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_ChargingStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_ChargingStateKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_ChargingStateKind}
 */
proto.evsemodule.Optional_ChargingStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_ChargingStateKind;
  return proto.evsemodule.Optional_ChargingStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_ChargingStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_ChargingStateKind}
 */
proto.evsemodule.Optional_ChargingStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.ChargingStateKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_ChargingStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_ChargingStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_ChargingStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_ChargingStateKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional ChargingStateKind value = 1;
 * @return {!proto.evsemodule.ChargingStateKind}
 */
proto.evsemodule.Optional_ChargingStateKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.ChargingStateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.ChargingStateKind} value
 * @return {!proto.evsemodule.Optional_ChargingStateKind} returns this
 */
proto.evsemodule.Optional_ChargingStateKind.prototype.setValue = function(value) {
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
proto.evsemodule.EVSEPoint.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEPoint.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEPoint} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEPoint.toObject = function(includeInstance, msg) {
  var f, obj = {
pb_function: (f = msg.getFunction()) && proto.evsemodule.EVSEFunction.toObject(includeInstance, f),
mode: (f = msg.getMode()) && commonmodule_commonmodule_pb.ENG_GridConnectModeKind.toObject(includeInstance, f),
ramprates: (f = msg.getRamprates()) && commonmodule_commonmodule_pb.RampRate.toObject(includeInstance, f),
reset: (f = msg.getReset()) && commonmodule_commonmodule_pb.ControlSPC.toObject(includeInstance, f),
state: (f = msg.getState()) && proto.evsemodule.Optional_ChargingStateKind.toObject(includeInstance, f),
enterserviceoperation: (f = msg.getEnterserviceoperation()) && commonmodule_commonmodule_pb.EnterServiceAPC.toObject(includeInstance, f),
hzwoperation: (f = msg.getHzwoperation()) && commonmodule_commonmodule_pb.HzWAPC.toObject(includeInstance, f),
limitwoperation: (f = msg.getLimitwoperation()) && commonmodule_commonmodule_pb.LimitWAPC.toObject(includeInstance, f),
pfoperation: (f = msg.getPfoperation()) && commonmodule_commonmodule_pb.PFSPC.toObject(includeInstance, f),
tmhztripoperation: (f = msg.getTmhztripoperation()) && commonmodule_commonmodule_pb.TmHzCSG.toObject(includeInstance, f),
tmvolttripoperation: (f = msg.getTmvolttripoperation()) && commonmodule_commonmodule_pb.TmVoltCSG.toObject(includeInstance, f),
varoperation: (f = msg.getVaroperation()) && commonmodule_commonmodule_pb.VarSPC.toObject(includeInstance, f),
voltvaroperation: (f = msg.getVoltvaroperation()) && commonmodule_commonmodule_pb.VoltVarCSG.toObject(includeInstance, f),
voltwoperation: (f = msg.getVoltwoperation()) && commonmodule_commonmodule_pb.VoltWCSG.toObject(includeInstance, f),
wvaroperation: (f = msg.getWvaroperation()) && commonmodule_commonmodule_pb.WVarCSG.toObject(includeInstance, f),
woperation: (f = msg.getWoperation()) && commonmodule_commonmodule_pb.WSPC.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEPoint}
 */
proto.evsemodule.EVSEPoint.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEPoint;
  return proto.evsemodule.EVSEPoint.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEPoint} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEPoint}
 */
proto.evsemodule.EVSEPoint.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 3:
      var value = new proto.evsemodule.EVSEFunction;
      reader.readMessage(value,proto.evsemodule.EVSEFunction.deserializeBinaryFromReader);
      msg.setFunction(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ENG_GridConnectModeKind;
      reader.readMessage(value,commonmodule_commonmodule_pb.ENG_GridConnectModeKind.deserializeBinaryFromReader);
      msg.setMode(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.RampRate;
      reader.readMessage(value,commonmodule_commonmodule_pb.RampRate.deserializeBinaryFromReader);
      msg.setRamprates(value);
      break;
    case 10:
      var value = new commonmodule_commonmodule_pb.ControlSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlSPC.deserializeBinaryFromReader);
      msg.setReset(value);
      break;
    case 11:
      var value = new proto.evsemodule.Optional_ChargingStateKind;
      reader.readMessage(value,proto.evsemodule.Optional_ChargingStateKind.deserializeBinaryFromReader);
      msg.setState(value);
      break;
    case 16:
      var value = new commonmodule_commonmodule_pb.EnterServiceAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.EnterServiceAPC.deserializeBinaryFromReader);
      msg.setEnterserviceoperation(value);
      break;
    case 17:
      var value = new commonmodule_commonmodule_pb.HzWAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.HzWAPC.deserializeBinaryFromReader);
      msg.setHzwoperation(value);
      break;
    case 18:
      var value = new commonmodule_commonmodule_pb.LimitWAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.LimitWAPC.deserializeBinaryFromReader);
      msg.setLimitwoperation(value);
      break;
    case 19:
      var value = new commonmodule_commonmodule_pb.PFSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.PFSPC.deserializeBinaryFromReader);
      msg.setPfoperation(value);
      break;
    case 20:
      var value = new commonmodule_commonmodule_pb.TmHzCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.TmHzCSG.deserializeBinaryFromReader);
      msg.setTmhztripoperation(value);
      break;
    case 21:
      var value = new commonmodule_commonmodule_pb.TmVoltCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.TmVoltCSG.deserializeBinaryFromReader);
      msg.setTmvolttripoperation(value);
      break;
    case 22:
      var value = new commonmodule_commonmodule_pb.VarSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.VarSPC.deserializeBinaryFromReader);
      msg.setVaroperation(value);
      break;
    case 23:
      var value = new commonmodule_commonmodule_pb.VoltVarCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltVarCSG.deserializeBinaryFromReader);
      msg.setVoltvaroperation(value);
      break;
    case 24:
      var value = new commonmodule_commonmodule_pb.VoltWCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltWCSG.deserializeBinaryFromReader);
      msg.setVoltwoperation(value);
      break;
    case 25:
      var value = new commonmodule_commonmodule_pb.WVarCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.WVarCSG.deserializeBinaryFromReader);
      msg.setWvaroperation(value);
      break;
    case 26:
      var value = new commonmodule_commonmodule_pb.WSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.WSPC.deserializeBinaryFromReader);
      msg.setWoperation(value);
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
proto.evsemodule.EVSEPoint.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEPoint.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEPoint} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEPoint.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getFunction();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEFunction.serializeBinaryToWriter
    );
  }
  f = message.getMode();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ENG_GridConnectModeKind.serializeBinaryToWriter
    );
  }
  f = message.getRamprates();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.RampRate.serializeBinaryToWriter
    );
  }
  f = message.getReset();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      commonmodule_commonmodule_pb.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getState();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.evsemodule.Optional_ChargingStateKind.serializeBinaryToWriter
    );
  }
  f = message.getEnterserviceoperation();
  if (f != null) {
    writer.writeMessage(
      16,
      f,
      commonmodule_commonmodule_pb.EnterServiceAPC.serializeBinaryToWriter
    );
  }
  f = message.getHzwoperation();
  if (f != null) {
    writer.writeMessage(
      17,
      f,
      commonmodule_commonmodule_pb.HzWAPC.serializeBinaryToWriter
    );
  }
  f = message.getLimitwoperation();
  if (f != null) {
    writer.writeMessage(
      18,
      f,
      commonmodule_commonmodule_pb.LimitWAPC.serializeBinaryToWriter
    );
  }
  f = message.getPfoperation();
  if (f != null) {
    writer.writeMessage(
      19,
      f,
      commonmodule_commonmodule_pb.PFSPC.serializeBinaryToWriter
    );
  }
  f = message.getTmhztripoperation();
  if (f != null) {
    writer.writeMessage(
      20,
      f,
      commonmodule_commonmodule_pb.TmHzCSG.serializeBinaryToWriter
    );
  }
  f = message.getTmvolttripoperation();
  if (f != null) {
    writer.writeMessage(
      21,
      f,
      commonmodule_commonmodule_pb.TmVoltCSG.serializeBinaryToWriter
    );
  }
  f = message.getVaroperation();
  if (f != null) {
    writer.writeMessage(
      22,
      f,
      commonmodule_commonmodule_pb.VarSPC.serializeBinaryToWriter
    );
  }
  f = message.getVoltvaroperation();
  if (f != null) {
    writer.writeMessage(
      23,
      f,
      commonmodule_commonmodule_pb.VoltVarCSG.serializeBinaryToWriter
    );
  }
  f = message.getVoltwoperation();
  if (f != null) {
    writer.writeMessage(
      24,
      f,
      commonmodule_commonmodule_pb.VoltWCSG.serializeBinaryToWriter
    );
  }
  f = message.getWvaroperation();
  if (f != null) {
    writer.writeMessage(
      25,
      f,
      commonmodule_commonmodule_pb.WVarCSG.serializeBinaryToWriter
    );
  }
  f = message.getWoperation();
  if (f != null) {
    writer.writeMessage(
      26,
      f,
      commonmodule_commonmodule_pb.WSPC.serializeBinaryToWriter
    );
  }
};


/**
 * optional EVSEFunction function = 3;
 * @return {?proto.evsemodule.EVSEFunction}
 */
proto.evsemodule.EVSEPoint.prototype.getFunction = function() {
  return /** @type{?proto.evsemodule.EVSEFunction} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEFunction, 3));
};


/**
 * @param {?proto.evsemodule.EVSEFunction|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setFunction = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearFunction = function() {
  return this.setFunction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasFunction = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ENG_GridConnectModeKind mode = 4;
 * @return {?proto.commonmodule.ENG_GridConnectModeKind}
 */
proto.evsemodule.EVSEPoint.prototype.getMode = function() {
  return /** @type{?proto.commonmodule.ENG_GridConnectModeKind} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ENG_GridConnectModeKind, 4));
};


/**
 * @param {?proto.commonmodule.ENG_GridConnectModeKind|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setMode = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearMode = function() {
  return this.setMode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasMode = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.RampRate rampRates = 7;
 * @return {?proto.commonmodule.RampRate}
 */
proto.evsemodule.EVSEPoint.prototype.getRamprates = function() {
  return /** @type{?proto.commonmodule.RampRate} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.RampRate, 7));
};


/**
 * @param {?proto.commonmodule.RampRate|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setRamprates = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearRamprates = function() {
  return this.setRamprates(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasRamprates = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional commonmodule.ControlSPC reset = 10;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.evsemodule.EVSEPoint.prototype.getReset = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlSPC, 10));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setReset = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearReset = function() {
  return this.setReset(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasReset = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional Optional_ChargingStateKind state = 11;
 * @return {?proto.evsemodule.Optional_ChargingStateKind}
 */
proto.evsemodule.EVSEPoint.prototype.getState = function() {
  return /** @type{?proto.evsemodule.Optional_ChargingStateKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.Optional_ChargingStateKind, 11));
};


/**
 * @param {?proto.evsemodule.Optional_ChargingStateKind|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setState = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearState = function() {
  return this.setState(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasState = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional commonmodule.EnterServiceAPC enterServiceOperation = 16;
 * @return {?proto.commonmodule.EnterServiceAPC}
 */
proto.evsemodule.EVSEPoint.prototype.getEnterserviceoperation = function() {
  return /** @type{?proto.commonmodule.EnterServiceAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.EnterServiceAPC, 16));
};


/**
 * @param {?proto.commonmodule.EnterServiceAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setEnterserviceoperation = function(value) {
  return jspb.Message.setWrapperField(this, 16, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearEnterserviceoperation = function() {
  return this.setEnterserviceoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasEnterserviceoperation = function() {
  return jspb.Message.getField(this, 16) != null;
};


/**
 * optional commonmodule.HzWAPC hzWOperation = 17;
 * @return {?proto.commonmodule.HzWAPC}
 */
proto.evsemodule.EVSEPoint.prototype.getHzwoperation = function() {
  return /** @type{?proto.commonmodule.HzWAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.HzWAPC, 17));
};


/**
 * @param {?proto.commonmodule.HzWAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setHzwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 17, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearHzwoperation = function() {
  return this.setHzwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasHzwoperation = function() {
  return jspb.Message.getField(this, 17) != null;
};


/**
 * optional commonmodule.LimitWAPC limitWOperation = 18;
 * @return {?proto.commonmodule.LimitWAPC}
 */
proto.evsemodule.EVSEPoint.prototype.getLimitwoperation = function() {
  return /** @type{?proto.commonmodule.LimitWAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LimitWAPC, 18));
};


/**
 * @param {?proto.commonmodule.LimitWAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setLimitwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 18, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearLimitwoperation = function() {
  return this.setLimitwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasLimitwoperation = function() {
  return jspb.Message.getField(this, 18) != null;
};


/**
 * optional commonmodule.PFSPC pFOperation = 19;
 * @return {?proto.commonmodule.PFSPC}
 */
proto.evsemodule.EVSEPoint.prototype.getPfoperation = function() {
  return /** @type{?proto.commonmodule.PFSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.PFSPC, 19));
};


/**
 * @param {?proto.commonmodule.PFSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setPfoperation = function(value) {
  return jspb.Message.setWrapperField(this, 19, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearPfoperation = function() {
  return this.setPfoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasPfoperation = function() {
  return jspb.Message.getField(this, 19) != null;
};


/**
 * optional commonmodule.TmHzCSG tmHzTripOperation = 20;
 * @return {?proto.commonmodule.TmHzCSG}
 */
proto.evsemodule.EVSEPoint.prototype.getTmhztripoperation = function() {
  return /** @type{?proto.commonmodule.TmHzCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.TmHzCSG, 20));
};


/**
 * @param {?proto.commonmodule.TmHzCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setTmhztripoperation = function(value) {
  return jspb.Message.setWrapperField(this, 20, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearTmhztripoperation = function() {
  return this.setTmhztripoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasTmhztripoperation = function() {
  return jspb.Message.getField(this, 20) != null;
};


/**
 * optional commonmodule.TmVoltCSG tmVoltTripOperation = 21;
 * @return {?proto.commonmodule.TmVoltCSG}
 */
proto.evsemodule.EVSEPoint.prototype.getTmvolttripoperation = function() {
  return /** @type{?proto.commonmodule.TmVoltCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.TmVoltCSG, 21));
};


/**
 * @param {?proto.commonmodule.TmVoltCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setTmvolttripoperation = function(value) {
  return jspb.Message.setWrapperField(this, 21, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearTmvolttripoperation = function() {
  return this.setTmvolttripoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasTmvolttripoperation = function() {
  return jspb.Message.getField(this, 21) != null;
};


/**
 * optional commonmodule.VarSPC vArOperation = 22;
 * @return {?proto.commonmodule.VarSPC}
 */
proto.evsemodule.EVSEPoint.prototype.getVaroperation = function() {
  return /** @type{?proto.commonmodule.VarSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VarSPC, 22));
};


/**
 * @param {?proto.commonmodule.VarSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setVaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 22, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearVaroperation = function() {
  return this.setVaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasVaroperation = function() {
  return jspb.Message.getField(this, 22) != null;
};


/**
 * optional commonmodule.VoltVarCSG voltVarOperation = 23;
 * @return {?proto.commonmodule.VoltVarCSG}
 */
proto.evsemodule.EVSEPoint.prototype.getVoltvaroperation = function() {
  return /** @type{?proto.commonmodule.VoltVarCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltVarCSG, 23));
};


/**
 * @param {?proto.commonmodule.VoltVarCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setVoltvaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 23, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearVoltvaroperation = function() {
  return this.setVoltvaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasVoltvaroperation = function() {
  return jspb.Message.getField(this, 23) != null;
};


/**
 * optional commonmodule.VoltWCSG voltWOperation = 24;
 * @return {?proto.commonmodule.VoltWCSG}
 */
proto.evsemodule.EVSEPoint.prototype.getVoltwoperation = function() {
  return /** @type{?proto.commonmodule.VoltWCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltWCSG, 24));
};


/**
 * @param {?proto.commonmodule.VoltWCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setVoltwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 24, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearVoltwoperation = function() {
  return this.setVoltwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasVoltwoperation = function() {
  return jspb.Message.getField(this, 24) != null;
};


/**
 * optional commonmodule.WVarCSG wVarOperation = 25;
 * @return {?proto.commonmodule.WVarCSG}
 */
proto.evsemodule.EVSEPoint.prototype.getWvaroperation = function() {
  return /** @type{?proto.commonmodule.WVarCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.WVarCSG, 25));
};


/**
 * @param {?proto.commonmodule.WVarCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setWvaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 25, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearWvaroperation = function() {
  return this.setWvaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasWvaroperation = function() {
  return jspb.Message.getField(this, 25) != null;
};


/**
 * optional commonmodule.WSPC wOperation = 26;
 * @return {?proto.commonmodule.WSPC}
 */
proto.evsemodule.EVSEPoint.prototype.getWoperation = function() {
  return /** @type{?proto.commonmodule.WSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.WSPC, 26));
};


/**
 * @param {?proto.commonmodule.WSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPoint} returns this
*/
proto.evsemodule.EVSEPoint.prototype.setWoperation = function(value) {
  return jspb.Message.setWrapperField(this, 26, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPoint} returns this
 */
proto.evsemodule.EVSEPoint.prototype.clearWoperation = function() {
  return this.setWoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPoint.prototype.hasWoperation = function() {
  return jspb.Message.getField(this, 26) != null;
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
proto.evsemodule.EVSECurvePoint.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECurvePoint.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECurvePoint} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECurvePoint.toObject = function(includeInstance, msg) {
  var f, obj = {
control: (f = msg.getControl()) && proto.evsemodule.EVSEPoint.toObject(includeInstance, f),
starttime: (f = msg.getStarttime()) && commonmodule_commonmodule_pb.ControlTimestamp.toObject(includeInstance, f),
duration: jspb.Message.getFieldWithDefault(msg, 3, 0),
stacklevel: jspb.Message.getFieldWithDefault(msg, 4, 0),
id: jspb.Message.getFieldWithDefault(msg, 5, 0)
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
 * @return {!proto.evsemodule.EVSECurvePoint}
 */
proto.evsemodule.EVSECurvePoint.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECurvePoint;
  return proto.evsemodule.EVSECurvePoint.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECurvePoint} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECurvePoint}
 */
proto.evsemodule.EVSECurvePoint.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.evsemodule.EVSEPoint;
      reader.readMessage(value,proto.evsemodule.EVSEPoint.deserializeBinaryFromReader);
      msg.setControl(value);
      break;
    case 2:
      var value = new commonmodule_commonmodule_pb.ControlTimestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlTimestamp.deserializeBinaryFromReader);
      msg.setStarttime(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setDuration(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setStacklevel(value);
      break;
    case 5:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setId(value);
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
proto.evsemodule.EVSECurvePoint.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECurvePoint.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECurvePoint} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECurvePoint.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControl();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.evsemodule.EVSEPoint.serializeBinaryToWriter
    );
  }
  f = message.getStarttime();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      commonmodule_commonmodule_pb.ControlTimestamp.serializeBinaryToWriter
    );
  }
  f = message.getDuration();
  if (f !== 0) {
    writer.writeUint64(
      3,
      f
    );
  }
  f = message.getStacklevel();
  if (f !== 0) {
    writer.writeUint64(
      4,
      f
    );
  }
  f = message.getId();
  if (f !== 0) {
    writer.writeUint64(
      5,
      f
    );
  }
};


/**
 * optional EVSEPoint control = 1;
 * @return {?proto.evsemodule.EVSEPoint}
 */
proto.evsemodule.EVSECurvePoint.prototype.getControl = function() {
  return /** @type{?proto.evsemodule.EVSEPoint} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEPoint, 1));
};


/**
 * @param {?proto.evsemodule.EVSEPoint|undefined} value
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
*/
proto.evsemodule.EVSECurvePoint.prototype.setControl = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
 */
proto.evsemodule.EVSECurvePoint.prototype.clearControl = function() {
  return this.setControl(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECurvePoint.prototype.hasControl = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.ControlTimestamp startTime = 2;
 * @return {?proto.commonmodule.ControlTimestamp}
 */
proto.evsemodule.EVSECurvePoint.prototype.getStarttime = function() {
  return /** @type{?proto.commonmodule.ControlTimestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlTimestamp, 2));
};


/**
 * @param {?proto.commonmodule.ControlTimestamp|undefined} value
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
*/
proto.evsemodule.EVSECurvePoint.prototype.setStarttime = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
 */
proto.evsemodule.EVSECurvePoint.prototype.clearStarttime = function() {
  return this.setStarttime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSECurvePoint.prototype.hasStarttime = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional uint64 duration = 3;
 * @return {number}
 */
proto.evsemodule.EVSECurvePoint.prototype.getDuration = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
 */
proto.evsemodule.EVSECurvePoint.prototype.setDuration = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};


/**
 * optional uint64 stackLevel = 4;
 * @return {number}
 */
proto.evsemodule.EVSECurvePoint.prototype.getStacklevel = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
 */
proto.evsemodule.EVSECurvePoint.prototype.setStacklevel = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional uint64 id = 5;
 * @return {number}
 */
proto.evsemodule.EVSECurvePoint.prototype.getId = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 5, 0));
};


/**
 * @param {number} value
 * @return {!proto.evsemodule.EVSECurvePoint} returns this
 */
proto.evsemodule.EVSECurvePoint.prototype.setId = function(value) {
  return jspb.Message.setProto3IntField(this, 5, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSECSG.repeatedFields_ = [1];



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
proto.evsemodule.EVSECSG.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSECSG.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSECSG} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECSG.toObject = function(includeInstance, msg) {
  var f, obj = {
crvptsList: jspb.Message.toObjectList(msg.getCrvptsList(),
    proto.evsemodule.EVSECurvePoint.toObject, includeInstance)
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
 * @return {!proto.evsemodule.EVSECSG}
 */
proto.evsemodule.EVSECSG.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSECSG;
  return proto.evsemodule.EVSECSG.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSECSG} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSECSG}
 */
proto.evsemodule.EVSECSG.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.evsemodule.EVSECurvePoint;
      reader.readMessage(value,proto.evsemodule.EVSECurvePoint.deserializeBinaryFromReader);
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
proto.evsemodule.EVSECSG.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSECSG.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSECSG} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSECSG.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getCrvptsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.evsemodule.EVSECurvePoint.serializeBinaryToWriter
    );
  }
};


/**
 * repeated EVSECurvePoint crvPts = 1;
 * @return {!Array<!proto.evsemodule.EVSECurvePoint>}
 */
proto.evsemodule.EVSECSG.prototype.getCrvptsList = function() {
  return /** @type{!Array<!proto.evsemodule.EVSECurvePoint>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.EVSECurvePoint, 1));
};


/**
 * @param {!Array<!proto.evsemodule.EVSECurvePoint>} value
 * @return {!proto.evsemodule.EVSECSG} returns this
*/
proto.evsemodule.EVSECSG.prototype.setCrvptsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.evsemodule.EVSECurvePoint=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.EVSECurvePoint}
 */
proto.evsemodule.EVSECSG.prototype.addCrvpts = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.evsemodule.EVSECurvePoint, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSECSG} returns this
 */
proto.evsemodule.EVSECSG.prototype.clearCrvptsList = function() {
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
proto.evsemodule.DESEControlScheduleFSCH.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.DESEControlScheduleFSCH.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.DESEControlScheduleFSCH} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DESEControlScheduleFSCH.toObject = function(includeInstance, msg) {
  var f, obj = {
valdcsg: (f = msg.getValdcsg()) && proto.evsemodule.EVSECSG.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.DESEControlScheduleFSCH}
 */
proto.evsemodule.DESEControlScheduleFSCH.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.DESEControlScheduleFSCH;
  return proto.evsemodule.DESEControlScheduleFSCH.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.DESEControlScheduleFSCH} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.DESEControlScheduleFSCH}
 */
proto.evsemodule.DESEControlScheduleFSCH.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.evsemodule.EVSECSG;
      reader.readMessage(value,proto.evsemodule.EVSECSG.deserializeBinaryFromReader);
      msg.setValdcsg(value);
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
proto.evsemodule.DESEControlScheduleFSCH.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.DESEControlScheduleFSCH.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.DESEControlScheduleFSCH} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DESEControlScheduleFSCH.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValdcsg();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.evsemodule.EVSECSG.serializeBinaryToWriter
    );
  }
};


/**
 * optional EVSECSG ValDCSG = 1;
 * @return {?proto.evsemodule.EVSECSG}
 */
proto.evsemodule.DESEControlScheduleFSCH.prototype.getValdcsg = function() {
  return /** @type{?proto.evsemodule.EVSECSG} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSECSG, 1));
};


/**
 * @param {?proto.evsemodule.EVSECSG|undefined} value
 * @return {!proto.evsemodule.DESEControlScheduleFSCH} returns this
*/
proto.evsemodule.DESEControlScheduleFSCH.prototype.setValdcsg = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.DESEControlScheduleFSCH} returns this
 */
proto.evsemodule.DESEControlScheduleFSCH.prototype.clearValdcsg = function() {
  return this.setValdcsg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.DESEControlScheduleFSCH.prototype.hasValdcsg = function() {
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
proto.evsemodule.DEEVControlScheduleFSCH.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.DEEVControlScheduleFSCH.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.DEEVControlScheduleFSCH} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DEEVControlScheduleFSCH.toObject = function(includeInstance, msg) {
  var f, obj = {
valacsg: (f = msg.getValacsg()) && commonmodule_commonmodule_pb.ScheduleCSG.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.DEEVControlScheduleFSCH}
 */
proto.evsemodule.DEEVControlScheduleFSCH.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.DEEVControlScheduleFSCH;
  return proto.evsemodule.DEEVControlScheduleFSCH.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.DEEVControlScheduleFSCH} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.DEEVControlScheduleFSCH}
 */
proto.evsemodule.DEEVControlScheduleFSCH.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ScheduleCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.ScheduleCSG.deserializeBinaryFromReader);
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
proto.evsemodule.DEEVControlScheduleFSCH.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.DEEVControlScheduleFSCH.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.DEEVControlScheduleFSCH} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DEEVControlScheduleFSCH.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getValacsg();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ScheduleCSG.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ScheduleCSG ValACSG = 1;
 * @return {?proto.commonmodule.ScheduleCSG}
 */
proto.evsemodule.DEEVControlScheduleFSCH.prototype.getValacsg = function() {
  return /** @type{?proto.commonmodule.ScheduleCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ScheduleCSG, 1));
};


/**
 * @param {?proto.commonmodule.ScheduleCSG|undefined} value
 * @return {!proto.evsemodule.DEEVControlScheduleFSCH} returns this
*/
proto.evsemodule.DEEVControlScheduleFSCH.prototype.setValacsg = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.DEEVControlScheduleFSCH} returns this
 */
proto.evsemodule.DEEVControlScheduleFSCH.prototype.clearValacsg = function() {
  return this.setValacsg(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.DEEVControlScheduleFSCH.prototype.hasValacsg = function() {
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
proto.evsemodule.ControlDEEV.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ControlDEEV.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ControlDEEV} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEEV.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && commonmodule_commonmodule_pb.LogicalNodeForControl.toObject(includeInstance, f),
deevcontrolschedulefsch: (f = msg.getDeevcontrolschedulefsch()) && proto.evsemodule.DEEVControlScheduleFSCH.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ControlDEEV}
 */
proto.evsemodule.ControlDEEV.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ControlDEEV;
  return proto.evsemodule.ControlDEEV.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ControlDEEV} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ControlDEEV}
 */
proto.evsemodule.ControlDEEV.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForControl;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 2:
      var value = new proto.evsemodule.DEEVControlScheduleFSCH;
      reader.readMessage(value,proto.evsemodule.DEEVControlScheduleFSCH.deserializeBinaryFromReader);
      msg.setDeevcontrolschedulefsch(value);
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
proto.evsemodule.ControlDEEV.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ControlDEEV.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ControlDEEV} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEEV.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getDeevcontrolschedulefsch();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.DEEVControlScheduleFSCH.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.evsemodule.ControlDEEV.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.evsemodule.ControlDEEV} returns this
*/
proto.evsemodule.ControlDEEV.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEEV} returns this
 */
proto.evsemodule.ControlDEEV.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEEV.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional DEEVControlScheduleFSCH deevControlScheduleFSCH = 2;
 * @return {?proto.evsemodule.DEEVControlScheduleFSCH}
 */
proto.evsemodule.ControlDEEV.prototype.getDeevcontrolschedulefsch = function() {
  return /** @type{?proto.evsemodule.DEEVControlScheduleFSCH} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.DEEVControlScheduleFSCH, 2));
};


/**
 * @param {?proto.evsemodule.DEEVControlScheduleFSCH|undefined} value
 * @return {!proto.evsemodule.ControlDEEV} returns this
*/
proto.evsemodule.ControlDEEV.prototype.setDeevcontrolschedulefsch = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEEV} returns this
 */
proto.evsemodule.ControlDEEV.prototype.clearDeevcontrolschedulefsch = function() {
  return this.setDeevcontrolschedulefsch(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEEV.prototype.hasDeevcontrolschedulefsch = function() {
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
proto.evsemodule.ControlDEAO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ControlDEAO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ControlDEAO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEAO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && commonmodule_commonmodule_pb.LogicalNodeForControl.toObject(includeInstance, f),
controldeev: (f = msg.getControldeev()) && proto.evsemodule.ControlDEEV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ControlDEAO}
 */
proto.evsemodule.ControlDEAO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ControlDEAO;
  return proto.evsemodule.ControlDEAO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ControlDEAO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ControlDEAO}
 */
proto.evsemodule.ControlDEAO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForControl;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 2:
      var value = new proto.evsemodule.ControlDEEV;
      reader.readMessage(value,proto.evsemodule.ControlDEEV.deserializeBinaryFromReader);
      msg.setControldeev(value);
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
proto.evsemodule.ControlDEAO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ControlDEAO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ControlDEAO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEAO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getControldeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.ControlDEEV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.evsemodule.ControlDEAO.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.evsemodule.ControlDEAO} returns this
*/
proto.evsemodule.ControlDEAO.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEAO} returns this
 */
proto.evsemodule.ControlDEAO.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEAO.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlDEEV controlDEEV = 2;
 * @return {?proto.evsemodule.ControlDEEV}
 */
proto.evsemodule.ControlDEAO.prototype.getControldeev = function() {
  return /** @type{?proto.evsemodule.ControlDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ControlDEEV, 2));
};


/**
 * @param {?proto.evsemodule.ControlDEEV|undefined} value
 * @return {!proto.evsemodule.ControlDEAO} returns this
*/
proto.evsemodule.ControlDEAO.prototype.setControldeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEAO} returns this
 */
proto.evsemodule.ControlDEAO.prototype.clearControldeev = function() {
  return this.setControldeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEAO.prototype.hasControldeev = function() {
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
proto.evsemodule.ControlDEDO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ControlDEDO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ControlDEDO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEDO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && commonmodule_commonmodule_pb.LogicalNodeForControl.toObject(includeInstance, f),
controldeev: (f = msg.getControldeev()) && proto.evsemodule.ControlDEEV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ControlDEDO}
 */
proto.evsemodule.ControlDEDO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ControlDEDO;
  return proto.evsemodule.ControlDEDO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ControlDEDO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ControlDEDO}
 */
proto.evsemodule.ControlDEDO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForControl;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 2:
      var value = new proto.evsemodule.ControlDEEV;
      reader.readMessage(value,proto.evsemodule.ControlDEEV.deserializeBinaryFromReader);
      msg.setControldeev(value);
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
proto.evsemodule.ControlDEDO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ControlDEDO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ControlDEDO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDEDO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getControldeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.ControlDEEV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.evsemodule.ControlDEDO.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.evsemodule.ControlDEDO} returns this
*/
proto.evsemodule.ControlDEDO.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEDO} returns this
 */
proto.evsemodule.ControlDEDO.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEDO.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ControlDEEV controlDEEV = 2;
 * @return {?proto.evsemodule.ControlDEEV}
 */
proto.evsemodule.ControlDEDO.prototype.getControldeev = function() {
  return /** @type{?proto.evsemodule.ControlDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ControlDEEV, 2));
};


/**
 * @param {?proto.evsemodule.ControlDEEV|undefined} value
 * @return {!proto.evsemodule.ControlDEDO} returns this
*/
proto.evsemodule.ControlDEDO.prototype.setControldeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDEDO} returns this
 */
proto.evsemodule.ControlDEDO.prototype.clearControldeev = function() {
  return this.setControldeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDEDO.prototype.hasControldeev = function() {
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
proto.evsemodule.ControlDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ControlDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ControlDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
controlfscc: (f = msg.getControlfscc()) && commonmodule_commonmodule_pb.ControlFSCC.toObject(includeInstance, f),
desecontrolschedulefsch: (f = msg.getDesecontrolschedulefsch()) && proto.evsemodule.DESEControlScheduleFSCH.toObject(includeInstance, f),
controldeao: (f = msg.getControldeao()) && proto.evsemodule.ControlDEAO.toObject(includeInstance, f),
controldeeo: (f = msg.getControldeeo()) && proto.evsemodule.ControlDEDO.toObject(includeInstance, f),
chaamax: (f = msg.getChaamax()) && google_protobuf_wrappers_pb.FloatValue.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ControlDESE}
 */
proto.evsemodule.ControlDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ControlDESE;
  return proto.evsemodule.ControlDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ControlDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ControlDESE}
 */
proto.evsemodule.ControlDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ControlFSCC;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlFSCC.deserializeBinaryFromReader);
      msg.setControlfscc(value);
      break;
    case 2:
      var value = new proto.evsemodule.DESEControlScheduleFSCH;
      reader.readMessage(value,proto.evsemodule.DESEControlScheduleFSCH.deserializeBinaryFromReader);
      msg.setDesecontrolschedulefsch(value);
      break;
    case 3:
      var value = new proto.evsemodule.ControlDEAO;
      reader.readMessage(value,proto.evsemodule.ControlDEAO.deserializeBinaryFromReader);
      msg.setControldeao(value);
      break;
    case 4:
      var value = new proto.evsemodule.ControlDEDO;
      reader.readMessage(value,proto.evsemodule.ControlDEDO.deserializeBinaryFromReader);
      msg.setControldeeo(value);
      break;
    case 5:
      var value = new google_protobuf_wrappers_pb.FloatValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.FloatValue.deserializeBinaryFromReader);
      msg.setChaamax(value);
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
proto.evsemodule.ControlDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ControlDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ControlDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ControlDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControlfscc();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ControlFSCC.serializeBinaryToWriter
    );
  }
  f = message.getDesecontrolschedulefsch();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.DESEControlScheduleFSCH.serializeBinaryToWriter
    );
  }
  f = message.getControldeao();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.ControlDEAO.serializeBinaryToWriter
    );
  }
  f = message.getControldeeo();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.evsemodule.ControlDEDO.serializeBinaryToWriter
    );
  }
  f = message.getChaamax();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      google_protobuf_wrappers_pb.FloatValue.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ControlFSCC controlFSCC = 1;
 * @return {?proto.commonmodule.ControlFSCC}
 */
proto.evsemodule.ControlDESE.prototype.getControlfscc = function() {
  return /** @type{?proto.commonmodule.ControlFSCC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlFSCC, 1));
};


/**
 * @param {?proto.commonmodule.ControlFSCC|undefined} value
 * @return {!proto.evsemodule.ControlDESE} returns this
*/
proto.evsemodule.ControlDESE.prototype.setControlfscc = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDESE} returns this
 */
proto.evsemodule.ControlDESE.prototype.clearControlfscc = function() {
  return this.setControlfscc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDESE.prototype.hasControlfscc = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional DESEControlScheduleFSCH deseControlScheduleFSCH = 2;
 * @return {?proto.evsemodule.DESEControlScheduleFSCH}
 */
proto.evsemodule.ControlDESE.prototype.getDesecontrolschedulefsch = function() {
  return /** @type{?proto.evsemodule.DESEControlScheduleFSCH} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.DESEControlScheduleFSCH, 2));
};


/**
 * @param {?proto.evsemodule.DESEControlScheduleFSCH|undefined} value
 * @return {!proto.evsemodule.ControlDESE} returns this
*/
proto.evsemodule.ControlDESE.prototype.setDesecontrolschedulefsch = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDESE} returns this
 */
proto.evsemodule.ControlDESE.prototype.clearDesecontrolschedulefsch = function() {
  return this.setDesecontrolschedulefsch(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDESE.prototype.hasDesecontrolschedulefsch = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ControlDEAO controlDEAO = 3;
 * @return {?proto.evsemodule.ControlDEAO}
 */
proto.evsemodule.ControlDESE.prototype.getControldeao = function() {
  return /** @type{?proto.evsemodule.ControlDEAO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ControlDEAO, 3));
};


/**
 * @param {?proto.evsemodule.ControlDEAO|undefined} value
 * @return {!proto.evsemodule.ControlDESE} returns this
*/
proto.evsemodule.ControlDESE.prototype.setControldeao = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDESE} returns this
 */
proto.evsemodule.ControlDESE.prototype.clearControldeao = function() {
  return this.setControldeao(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDESE.prototype.hasControldeao = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ControlDEDO controlDEEO = 4;
 * @return {?proto.evsemodule.ControlDEDO}
 */
proto.evsemodule.ControlDESE.prototype.getControldeeo = function() {
  return /** @type{?proto.evsemodule.ControlDEDO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ControlDEDO, 4));
};


/**
 * @param {?proto.evsemodule.ControlDEDO|undefined} value
 * @return {!proto.evsemodule.ControlDESE} returns this
*/
proto.evsemodule.ControlDESE.prototype.setControldeeo = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDESE} returns this
 */
proto.evsemodule.ControlDESE.prototype.clearControldeeo = function() {
  return this.setControldeeo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDESE.prototype.hasControldeeo = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional google.protobuf.FloatValue ChaAMax = 5;
 * @return {?proto.google.protobuf.FloatValue}
 */
proto.evsemodule.ControlDESE.prototype.getChaamax = function() {
  return /** @type{?proto.google.protobuf.FloatValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.FloatValue, 5));
};


/**
 * @param {?proto.google.protobuf.FloatValue|undefined} value
 * @return {!proto.evsemodule.ControlDESE} returns this
*/
proto.evsemodule.ControlDESE.prototype.setChaamax = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ControlDESE} returns this
 */
proto.evsemodule.ControlDESE.prototype.clearChaamax = function() {
  return this.setChaamax(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ControlDESE.prototype.hasChaamax = function() {
  return jspb.Message.getField(this, 5) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSEControl.repeatedFields_ = [2];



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
proto.evsemodule.EVSEControl.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEControl.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEControl} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEControl.toObject = function(includeInstance, msg) {
  var f, obj = {
controlvalue: (f = msg.getControlvalue()) && commonmodule_commonmodule_pb.ControlValue.toObject(includeInstance, f),
controldeseList: jspb.Message.toObjectList(msg.getControldeseList(),
    proto.evsemodule.ControlDESE.toObject, includeInstance),
check: (f = msg.getCheck()) && commonmodule_commonmodule_pb.CheckConditions.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEControl}
 */
proto.evsemodule.EVSEControl.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEControl;
  return proto.evsemodule.EVSEControl.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEControl} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEControl}
 */
proto.evsemodule.EVSEControl.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ControlValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlValue.deserializeBinaryFromReader);
      msg.setControlvalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.ControlDESE;
      reader.readMessage(value,proto.evsemodule.ControlDESE.deserializeBinaryFromReader);
      msg.addControldese(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.CheckConditions;
      reader.readMessage(value,commonmodule_commonmodule_pb.CheckConditions.deserializeBinaryFromReader);
      msg.setCheck(value);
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
proto.evsemodule.EVSEControl.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEControl.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEControl} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEControl.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControlvalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ControlValue.serializeBinaryToWriter
    );
  }
  f = message.getControldeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.ControlDESE.serializeBinaryToWriter
    );
  }
  f = message.getCheck();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.CheckConditions.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ControlValue controlValue = 1;
 * @return {?proto.commonmodule.ControlValue}
 */
proto.evsemodule.EVSEControl.prototype.getControlvalue = function() {
  return /** @type{?proto.commonmodule.ControlValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlValue, 1));
};


/**
 * @param {?proto.commonmodule.ControlValue|undefined} value
 * @return {!proto.evsemodule.EVSEControl} returns this
*/
proto.evsemodule.EVSEControl.prototype.setControlvalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEControl} returns this
 */
proto.evsemodule.EVSEControl.prototype.clearControlvalue = function() {
  return this.setControlvalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEControl.prototype.hasControlvalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated ControlDESE controlDESE = 2;
 * @return {!Array<!proto.evsemodule.ControlDESE>}
 */
proto.evsemodule.EVSEControl.prototype.getControldeseList = function() {
  return /** @type{!Array<!proto.evsemodule.ControlDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.ControlDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.ControlDESE>} value
 * @return {!proto.evsemodule.EVSEControl} returns this
*/
proto.evsemodule.EVSEControl.prototype.setControldeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.ControlDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.ControlDESE}
 */
proto.evsemodule.EVSEControl.prototype.addControldese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.ControlDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSEControl} returns this
 */
proto.evsemodule.EVSEControl.prototype.clearControldeseList = function() {
  return this.setControldeseList([]);
};


/**
 * optional commonmodule.CheckConditions check = 3;
 * @return {?proto.commonmodule.CheckConditions}
 */
proto.evsemodule.EVSEControl.prototype.getCheck = function() {
  return /** @type{?proto.commonmodule.CheckConditions} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.CheckConditions, 3));
};


/**
 * @param {?proto.commonmodule.CheckConditions|undefined} value
 * @return {!proto.evsemodule.EVSEControl} returns this
*/
proto.evsemodule.EVSEControl.prototype.setCheck = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEControl} returns this
 */
proto.evsemodule.EVSEControl.prototype.clearCheck = function() {
  return this.setCheck(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEControl.prototype.hasCheck = function() {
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
proto.evsemodule.EVSEControlProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEControlProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEControlProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEControlProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
controlmessageinfo: (f = msg.getControlmessageinfo()) && commonmodule_commonmodule_pb.ControlMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsecontrol: (f = msg.getEvsecontrol()) && proto.evsemodule.EVSEControl.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEControlProfile}
 */
proto.evsemodule.EVSEControlProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEControlProfile;
  return proto.evsemodule.EVSEControlProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEControlProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEControlProfile}
 */
proto.evsemodule.EVSEControlProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ControlMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlMessageInfo.deserializeBinaryFromReader);
      msg.setControlmessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEControl;
      reader.readMessage(value,proto.evsemodule.EVSEControl.deserializeBinaryFromReader);
      msg.setEvsecontrol(value);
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
proto.evsemodule.EVSEControlProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEControlProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEControlProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEControlProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControlmessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ControlMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsecontrol();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEControl.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ControlMessageInfo controlMessageInfo = 1;
 * @return {?proto.commonmodule.ControlMessageInfo}
 */
proto.evsemodule.EVSEControlProfile.prototype.getControlmessageinfo = function() {
  return /** @type{?proto.commonmodule.ControlMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.ControlMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
*/
proto.evsemodule.EVSEControlProfile.prototype.setControlmessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
 */
proto.evsemodule.EVSEControlProfile.prototype.clearControlmessageinfo = function() {
  return this.setControlmessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEControlProfile.prototype.hasControlmessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSEControlProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
*/
proto.evsemodule.EVSEControlProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
 */
proto.evsemodule.EVSEControlProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEControlProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSEControl evseControl = 3;
 * @return {?proto.evsemodule.EVSEControl}
 */
proto.evsemodule.EVSEControlProfile.prototype.getEvsecontrol = function() {
  return /** @type{?proto.evsemodule.EVSEControl} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEControl, 3));
};


/**
 * @param {?proto.evsemodule.EVSEControl|undefined} value
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
*/
proto.evsemodule.EVSEControlProfile.prototype.setEvsecontrol = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEControlProfile} returns this
 */
proto.evsemodule.EVSEControlProfile.prototype.clearEvsecontrol = function() {
  return this.setEvsecontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEControlProfile.prototype.hasEvsecontrol = function() {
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
proto.evsemodule.DiscreteControlDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.DiscreteControlDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.DiscreteControlDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DiscreteControlDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforcontrol: (f = msg.getLogicalnodeforcontrol()) && commonmodule_commonmodule_pb.LogicalNodeForControl.toObject(includeInstance, f),
control: (f = msg.getControl()) && proto.evsemodule.EVSEPoint.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.DiscreteControlDESE}
 */
proto.evsemodule.DiscreteControlDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.DiscreteControlDESE;
  return proto.evsemodule.DiscreteControlDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.DiscreteControlDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.DiscreteControlDESE}
 */
proto.evsemodule.DiscreteControlDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForControl;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForControl.deserializeBinaryFromReader);
      msg.setLogicalnodeforcontrol(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEPoint;
      reader.readMessage(value,proto.evsemodule.EVSEPoint.deserializeBinaryFromReader);
      msg.setControl(value);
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
proto.evsemodule.DiscreteControlDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.DiscreteControlDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.DiscreteControlDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.DiscreteControlDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforcontrol();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForControl.serializeBinaryToWriter
    );
  }
  f = message.getControl();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEPoint.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForControl logicalNodeForControl = 1;
 * @return {?proto.commonmodule.LogicalNodeForControl}
 */
proto.evsemodule.DiscreteControlDESE.prototype.getLogicalnodeforcontrol = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForControl} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForControl, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForControl|undefined} value
 * @return {!proto.evsemodule.DiscreteControlDESE} returns this
*/
proto.evsemodule.DiscreteControlDESE.prototype.setLogicalnodeforcontrol = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.DiscreteControlDESE} returns this
 */
proto.evsemodule.DiscreteControlDESE.prototype.clearLogicalnodeforcontrol = function() {
  return this.setLogicalnodeforcontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.DiscreteControlDESE.prototype.hasLogicalnodeforcontrol = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSEPoint control = 3;
 * @return {?proto.evsemodule.EVSEPoint}
 */
proto.evsemodule.DiscreteControlDESE.prototype.getControl = function() {
  return /** @type{?proto.evsemodule.EVSEPoint} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEPoint, 3));
};


/**
 * @param {?proto.evsemodule.EVSEPoint|undefined} value
 * @return {!proto.evsemodule.DiscreteControlDESE} returns this
*/
proto.evsemodule.DiscreteControlDESE.prototype.setControl = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.DiscreteControlDESE} returns this
 */
proto.evsemodule.DiscreteControlDESE.prototype.clearControl = function() {
  return this.setControl(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.DiscreteControlDESE.prototype.hasControl = function() {
  return jspb.Message.getField(this, 3) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSEDiscreteControl.repeatedFields_ = [2];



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
proto.evsemodule.EVSEDiscreteControl.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEDiscreteControl.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEDiscreteControl} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEDiscreteControl.toObject = function(includeInstance, msg) {
  var f, obj = {
controlvalue: (f = msg.getControlvalue()) && commonmodule_commonmodule_pb.ControlValue.toObject(includeInstance, f),
discretecontroldeseList: jspb.Message.toObjectList(msg.getDiscretecontroldeseList(),
    proto.evsemodule.DiscreteControlDESE.toObject, includeInstance),
check: (f = msg.getCheck()) && commonmodule_commonmodule_pb.CheckConditions.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEDiscreteControl}
 */
proto.evsemodule.EVSEDiscreteControl.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEDiscreteControl;
  return proto.evsemodule.EVSEDiscreteControl.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEDiscreteControl} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEDiscreteControl}
 */
proto.evsemodule.EVSEDiscreteControl.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ControlValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlValue.deserializeBinaryFromReader);
      msg.setControlvalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.DiscreteControlDESE;
      reader.readMessage(value,proto.evsemodule.DiscreteControlDESE.deserializeBinaryFromReader);
      msg.addDiscretecontroldese(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.CheckConditions;
      reader.readMessage(value,commonmodule_commonmodule_pb.CheckConditions.deserializeBinaryFromReader);
      msg.setCheck(value);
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
proto.evsemodule.EVSEDiscreteControl.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEDiscreteControl.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEDiscreteControl} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEDiscreteControl.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControlvalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ControlValue.serializeBinaryToWriter
    );
  }
  f = message.getDiscretecontroldeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.DiscreteControlDESE.serializeBinaryToWriter
    );
  }
  f = message.getCheck();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.CheckConditions.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ControlValue controlValue = 1;
 * @return {?proto.commonmodule.ControlValue}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.getControlvalue = function() {
  return /** @type{?proto.commonmodule.ControlValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlValue, 1));
};


/**
 * @param {?proto.commonmodule.ControlValue|undefined} value
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
*/
proto.evsemodule.EVSEDiscreteControl.prototype.setControlvalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
 */
proto.evsemodule.EVSEDiscreteControl.prototype.clearControlvalue = function() {
  return this.setControlvalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.hasControlvalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated DiscreteControlDESE discreteControlDESE = 2;
 * @return {!Array<!proto.evsemodule.DiscreteControlDESE>}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.getDiscretecontroldeseList = function() {
  return /** @type{!Array<!proto.evsemodule.DiscreteControlDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.DiscreteControlDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.DiscreteControlDESE>} value
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
*/
proto.evsemodule.EVSEDiscreteControl.prototype.setDiscretecontroldeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.DiscreteControlDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.DiscreteControlDESE}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.addDiscretecontroldese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.DiscreteControlDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
 */
proto.evsemodule.EVSEDiscreteControl.prototype.clearDiscretecontroldeseList = function() {
  return this.setDiscretecontroldeseList([]);
};


/**
 * optional commonmodule.CheckConditions check = 3;
 * @return {?proto.commonmodule.CheckConditions}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.getCheck = function() {
  return /** @type{?proto.commonmodule.CheckConditions} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.CheckConditions, 3));
};


/**
 * @param {?proto.commonmodule.CheckConditions|undefined} value
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
*/
proto.evsemodule.EVSEDiscreteControl.prototype.setCheck = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEDiscreteControl} returns this
 */
proto.evsemodule.EVSEDiscreteControl.prototype.clearCheck = function() {
  return this.setCheck(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEDiscreteControl.prototype.hasCheck = function() {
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
proto.evsemodule.EVSEDiscreteControlProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEDiscreteControlProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEDiscreteControlProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEDiscreteControlProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
controlmessageinfo: (f = msg.getControlmessageinfo()) && commonmodule_commonmodule_pb.ControlMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsediscretecontrol: (f = msg.getEvsediscretecontrol()) && proto.evsemodule.EVSEDiscreteControl.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile}
 */
proto.evsemodule.EVSEDiscreteControlProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEDiscreteControlProfile;
  return proto.evsemodule.EVSEDiscreteControlProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEDiscreteControlProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile}
 */
proto.evsemodule.EVSEDiscreteControlProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ControlMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlMessageInfo.deserializeBinaryFromReader);
      msg.setControlmessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEDiscreteControl;
      reader.readMessage(value,proto.evsemodule.EVSEDiscreteControl.deserializeBinaryFromReader);
      msg.setEvsediscretecontrol(value);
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
proto.evsemodule.EVSEDiscreteControlProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEDiscreteControlProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEDiscreteControlProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEDiscreteControlProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getControlmessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ControlMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsediscretecontrol();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEDiscreteControl.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ControlMessageInfo controlMessageInfo = 1;
 * @return {?proto.commonmodule.ControlMessageInfo}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.getControlmessageinfo = function() {
  return /** @type{?proto.commonmodule.ControlMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.ControlMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
*/
proto.evsemodule.EVSEDiscreteControlProfile.prototype.setControlmessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.clearControlmessageinfo = function() {
  return this.setControlmessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.hasControlmessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
*/
proto.evsemodule.EVSEDiscreteControlProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSEDiscreteControl evseDiscreteControl = 3;
 * @return {?proto.evsemodule.EVSEDiscreteControl}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.getEvsediscretecontrol = function() {
  return /** @type{?proto.evsemodule.EVSEDiscreteControl} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEDiscreteControl, 3));
};


/**
 * @param {?proto.evsemodule.EVSEDiscreteControl|undefined} value
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
*/
proto.evsemodule.EVSEDiscreteControlProfile.prototype.setEvsediscretecontrol = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEDiscreteControlProfile} returns this
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.clearEvsediscretecontrol = function() {
  return this.setEvsediscretecontrol(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEDiscreteControlProfile.prototype.hasEvsediscretecontrol = function() {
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
proto.evsemodule.EVSEPointStatus.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEPointStatus.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEPointStatus} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEPointStatus.toObject = function(includeInstance, msg) {
  var f, obj = {
pb_function: (f = msg.getFunction()) && proto.evsemodule.EVSEFunction.toObject(includeInstance, f),
mode: (f = msg.getMode()) && commonmodule_commonmodule_pb.ENG_GridConnectModeKind.toObject(includeInstance, f),
ramprates: (f = msg.getRamprates()) && commonmodule_commonmodule_pb.RampRate.toObject(includeInstance, f),
reset: (f = msg.getReset()) && commonmodule_commonmodule_pb.ControlSPC.toObject(includeInstance, f),
state: (f = msg.getState()) && proto.evsemodule.Optional_ChargingStateKind.toObject(includeInstance, f),
enterserviceoperation: (f = msg.getEnterserviceoperation()) && commonmodule_commonmodule_pb.EnterServiceAPC.toObject(includeInstance, f),
hzwoperation: (f = msg.getHzwoperation()) && commonmodule_commonmodule_pb.HzWAPC.toObject(includeInstance, f),
limitwoperation: (f = msg.getLimitwoperation()) && commonmodule_commonmodule_pb.LimitWAPC.toObject(includeInstance, f),
pfoperation: (f = msg.getPfoperation()) && commonmodule_commonmodule_pb.PFSPC.toObject(includeInstance, f),
tmhztripoperation: (f = msg.getTmhztripoperation()) && commonmodule_commonmodule_pb.TmHzCSG.toObject(includeInstance, f),
tmvolttripoperation: (f = msg.getTmvolttripoperation()) && commonmodule_commonmodule_pb.TmVoltCSG.toObject(includeInstance, f),
varoperation: (f = msg.getVaroperation()) && commonmodule_commonmodule_pb.VarSPC.toObject(includeInstance, f),
voltvaroperation: (f = msg.getVoltvaroperation()) && commonmodule_commonmodule_pb.VoltVarCSG.toObject(includeInstance, f),
voltwoperation: (f = msg.getVoltwoperation()) && commonmodule_commonmodule_pb.VoltWCSG.toObject(includeInstance, f),
wvaroperation: (f = msg.getWvaroperation()) && commonmodule_commonmodule_pb.WVarCSG.toObject(includeInstance, f),
woperation: (f = msg.getWoperation()) && commonmodule_commonmodule_pb.WSPC.toObject(includeInstance, f),
norestricenable: (f = msg.getNorestricenable()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
chargecontrolenable: (f = msg.getChargecontrolenable()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEPointStatus}
 */
proto.evsemodule.EVSEPointStatus.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEPointStatus;
  return proto.evsemodule.EVSEPointStatus.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEPointStatus} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEPointStatus}
 */
proto.evsemodule.EVSEPointStatus.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 3:
      var value = new proto.evsemodule.EVSEFunction;
      reader.readMessage(value,proto.evsemodule.EVSEFunction.deserializeBinaryFromReader);
      msg.setFunction(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.ENG_GridConnectModeKind;
      reader.readMessage(value,commonmodule_commonmodule_pb.ENG_GridConnectModeKind.deserializeBinaryFromReader);
      msg.setMode(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.RampRate;
      reader.readMessage(value,commonmodule_commonmodule_pb.RampRate.deserializeBinaryFromReader);
      msg.setRamprates(value);
      break;
    case 10:
      var value = new commonmodule_commonmodule_pb.ControlSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.ControlSPC.deserializeBinaryFromReader);
      msg.setReset(value);
      break;
    case 11:
      var value = new proto.evsemodule.Optional_ChargingStateKind;
      reader.readMessage(value,proto.evsemodule.Optional_ChargingStateKind.deserializeBinaryFromReader);
      msg.setState(value);
      break;
    case 16:
      var value = new commonmodule_commonmodule_pb.EnterServiceAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.EnterServiceAPC.deserializeBinaryFromReader);
      msg.setEnterserviceoperation(value);
      break;
    case 17:
      var value = new commonmodule_commonmodule_pb.HzWAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.HzWAPC.deserializeBinaryFromReader);
      msg.setHzwoperation(value);
      break;
    case 18:
      var value = new commonmodule_commonmodule_pb.LimitWAPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.LimitWAPC.deserializeBinaryFromReader);
      msg.setLimitwoperation(value);
      break;
    case 19:
      var value = new commonmodule_commonmodule_pb.PFSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.PFSPC.deserializeBinaryFromReader);
      msg.setPfoperation(value);
      break;
    case 20:
      var value = new commonmodule_commonmodule_pb.TmHzCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.TmHzCSG.deserializeBinaryFromReader);
      msg.setTmhztripoperation(value);
      break;
    case 21:
      var value = new commonmodule_commonmodule_pb.TmVoltCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.TmVoltCSG.deserializeBinaryFromReader);
      msg.setTmvolttripoperation(value);
      break;
    case 22:
      var value = new commonmodule_commonmodule_pb.VarSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.VarSPC.deserializeBinaryFromReader);
      msg.setVaroperation(value);
      break;
    case 23:
      var value = new commonmodule_commonmodule_pb.VoltVarCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltVarCSG.deserializeBinaryFromReader);
      msg.setVoltvaroperation(value);
      break;
    case 24:
      var value = new commonmodule_commonmodule_pb.VoltWCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.VoltWCSG.deserializeBinaryFromReader);
      msg.setVoltwoperation(value);
      break;
    case 25:
      var value = new commonmodule_commonmodule_pb.WVarCSG;
      reader.readMessage(value,commonmodule_commonmodule_pb.WVarCSG.deserializeBinaryFromReader);
      msg.setWvaroperation(value);
      break;
    case 26:
      var value = new commonmodule_commonmodule_pb.WSPC;
      reader.readMessage(value,commonmodule_commonmodule_pb.WSPC.deserializeBinaryFromReader);
      msg.setWoperation(value);
      break;
    case 27:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setNorestricenable(value);
      break;
    case 28:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setChargecontrolenable(value);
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
proto.evsemodule.EVSEPointStatus.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEPointStatus.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEPointStatus} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEPointStatus.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getFunction();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEFunction.serializeBinaryToWriter
    );
  }
  f = message.getMode();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.ENG_GridConnectModeKind.serializeBinaryToWriter
    );
  }
  f = message.getRamprates();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.RampRate.serializeBinaryToWriter
    );
  }
  f = message.getReset();
  if (f != null) {
    writer.writeMessage(
      10,
      f,
      commonmodule_commonmodule_pb.ControlSPC.serializeBinaryToWriter
    );
  }
  f = message.getState();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      proto.evsemodule.Optional_ChargingStateKind.serializeBinaryToWriter
    );
  }
  f = message.getEnterserviceoperation();
  if (f != null) {
    writer.writeMessage(
      16,
      f,
      commonmodule_commonmodule_pb.EnterServiceAPC.serializeBinaryToWriter
    );
  }
  f = message.getHzwoperation();
  if (f != null) {
    writer.writeMessage(
      17,
      f,
      commonmodule_commonmodule_pb.HzWAPC.serializeBinaryToWriter
    );
  }
  f = message.getLimitwoperation();
  if (f != null) {
    writer.writeMessage(
      18,
      f,
      commonmodule_commonmodule_pb.LimitWAPC.serializeBinaryToWriter
    );
  }
  f = message.getPfoperation();
  if (f != null) {
    writer.writeMessage(
      19,
      f,
      commonmodule_commonmodule_pb.PFSPC.serializeBinaryToWriter
    );
  }
  f = message.getTmhztripoperation();
  if (f != null) {
    writer.writeMessage(
      20,
      f,
      commonmodule_commonmodule_pb.TmHzCSG.serializeBinaryToWriter
    );
  }
  f = message.getTmvolttripoperation();
  if (f != null) {
    writer.writeMessage(
      21,
      f,
      commonmodule_commonmodule_pb.TmVoltCSG.serializeBinaryToWriter
    );
  }
  f = message.getVaroperation();
  if (f != null) {
    writer.writeMessage(
      22,
      f,
      commonmodule_commonmodule_pb.VarSPC.serializeBinaryToWriter
    );
  }
  f = message.getVoltvaroperation();
  if (f != null) {
    writer.writeMessage(
      23,
      f,
      commonmodule_commonmodule_pb.VoltVarCSG.serializeBinaryToWriter
    );
  }
  f = message.getVoltwoperation();
  if (f != null) {
    writer.writeMessage(
      24,
      f,
      commonmodule_commonmodule_pb.VoltWCSG.serializeBinaryToWriter
    );
  }
  f = message.getWvaroperation();
  if (f != null) {
    writer.writeMessage(
      25,
      f,
      commonmodule_commonmodule_pb.WVarCSG.serializeBinaryToWriter
    );
  }
  f = message.getWoperation();
  if (f != null) {
    writer.writeMessage(
      26,
      f,
      commonmodule_commonmodule_pb.WSPC.serializeBinaryToWriter
    );
  }
  f = message.getNorestricenable();
  if (f != null) {
    writer.writeMessage(
      27,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getChargecontrolenable();
  if (f != null) {
    writer.writeMessage(
      28,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
};


/**
 * optional EVSEFunction function = 3;
 * @return {?proto.evsemodule.EVSEFunction}
 */
proto.evsemodule.EVSEPointStatus.prototype.getFunction = function() {
  return /** @type{?proto.evsemodule.EVSEFunction} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEFunction, 3));
};


/**
 * @param {?proto.evsemodule.EVSEFunction|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setFunction = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearFunction = function() {
  return this.setFunction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasFunction = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.ENG_GridConnectModeKind mode = 4;
 * @return {?proto.commonmodule.ENG_GridConnectModeKind}
 */
proto.evsemodule.EVSEPointStatus.prototype.getMode = function() {
  return /** @type{?proto.commonmodule.ENG_GridConnectModeKind} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ENG_GridConnectModeKind, 4));
};


/**
 * @param {?proto.commonmodule.ENG_GridConnectModeKind|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setMode = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearMode = function() {
  return this.setMode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasMode = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.RampRate rampRates = 7;
 * @return {?proto.commonmodule.RampRate}
 */
proto.evsemodule.EVSEPointStatus.prototype.getRamprates = function() {
  return /** @type{?proto.commonmodule.RampRate} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.RampRate, 7));
};


/**
 * @param {?proto.commonmodule.RampRate|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setRamprates = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearRamprates = function() {
  return this.setRamprates(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasRamprates = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional commonmodule.ControlSPC reset = 10;
 * @return {?proto.commonmodule.ControlSPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getReset = function() {
  return /** @type{?proto.commonmodule.ControlSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ControlSPC, 10));
};


/**
 * @param {?proto.commonmodule.ControlSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setReset = function(value) {
  return jspb.Message.setWrapperField(this, 10, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearReset = function() {
  return this.setReset(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasReset = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * optional Optional_ChargingStateKind state = 11;
 * @return {?proto.evsemodule.Optional_ChargingStateKind}
 */
proto.evsemodule.EVSEPointStatus.prototype.getState = function() {
  return /** @type{?proto.evsemodule.Optional_ChargingStateKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.Optional_ChargingStateKind, 11));
};


/**
 * @param {?proto.evsemodule.Optional_ChargingStateKind|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setState = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearState = function() {
  return this.setState(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasState = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * optional commonmodule.EnterServiceAPC enterServiceOperation = 16;
 * @return {?proto.commonmodule.EnterServiceAPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getEnterserviceoperation = function() {
  return /** @type{?proto.commonmodule.EnterServiceAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.EnterServiceAPC, 16));
};


/**
 * @param {?proto.commonmodule.EnterServiceAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setEnterserviceoperation = function(value) {
  return jspb.Message.setWrapperField(this, 16, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearEnterserviceoperation = function() {
  return this.setEnterserviceoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasEnterserviceoperation = function() {
  return jspb.Message.getField(this, 16) != null;
};


/**
 * optional commonmodule.HzWAPC hzWOperation = 17;
 * @return {?proto.commonmodule.HzWAPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getHzwoperation = function() {
  return /** @type{?proto.commonmodule.HzWAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.HzWAPC, 17));
};


/**
 * @param {?proto.commonmodule.HzWAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setHzwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 17, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearHzwoperation = function() {
  return this.setHzwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasHzwoperation = function() {
  return jspb.Message.getField(this, 17) != null;
};


/**
 * optional commonmodule.LimitWAPC limitWOperation = 18;
 * @return {?proto.commonmodule.LimitWAPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getLimitwoperation = function() {
  return /** @type{?proto.commonmodule.LimitWAPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LimitWAPC, 18));
};


/**
 * @param {?proto.commonmodule.LimitWAPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setLimitwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 18, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearLimitwoperation = function() {
  return this.setLimitwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasLimitwoperation = function() {
  return jspb.Message.getField(this, 18) != null;
};


/**
 * optional commonmodule.PFSPC pFOperation = 19;
 * @return {?proto.commonmodule.PFSPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getPfoperation = function() {
  return /** @type{?proto.commonmodule.PFSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.PFSPC, 19));
};


/**
 * @param {?proto.commonmodule.PFSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setPfoperation = function(value) {
  return jspb.Message.setWrapperField(this, 19, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearPfoperation = function() {
  return this.setPfoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasPfoperation = function() {
  return jspb.Message.getField(this, 19) != null;
};


/**
 * optional commonmodule.TmHzCSG tmHzTripOperation = 20;
 * @return {?proto.commonmodule.TmHzCSG}
 */
proto.evsemodule.EVSEPointStatus.prototype.getTmhztripoperation = function() {
  return /** @type{?proto.commonmodule.TmHzCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.TmHzCSG, 20));
};


/**
 * @param {?proto.commonmodule.TmHzCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setTmhztripoperation = function(value) {
  return jspb.Message.setWrapperField(this, 20, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearTmhztripoperation = function() {
  return this.setTmhztripoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasTmhztripoperation = function() {
  return jspb.Message.getField(this, 20) != null;
};


/**
 * optional commonmodule.TmVoltCSG tmVoltTripOperation = 21;
 * @return {?proto.commonmodule.TmVoltCSG}
 */
proto.evsemodule.EVSEPointStatus.prototype.getTmvolttripoperation = function() {
  return /** @type{?proto.commonmodule.TmVoltCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.TmVoltCSG, 21));
};


/**
 * @param {?proto.commonmodule.TmVoltCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setTmvolttripoperation = function(value) {
  return jspb.Message.setWrapperField(this, 21, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearTmvolttripoperation = function() {
  return this.setTmvolttripoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasTmvolttripoperation = function() {
  return jspb.Message.getField(this, 21) != null;
};


/**
 * optional commonmodule.VarSPC vArOperation = 22;
 * @return {?proto.commonmodule.VarSPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getVaroperation = function() {
  return /** @type{?proto.commonmodule.VarSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VarSPC, 22));
};


/**
 * @param {?proto.commonmodule.VarSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setVaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 22, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearVaroperation = function() {
  return this.setVaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasVaroperation = function() {
  return jspb.Message.getField(this, 22) != null;
};


/**
 * optional commonmodule.VoltVarCSG voltVarOperation = 23;
 * @return {?proto.commonmodule.VoltVarCSG}
 */
proto.evsemodule.EVSEPointStatus.prototype.getVoltvaroperation = function() {
  return /** @type{?proto.commonmodule.VoltVarCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltVarCSG, 23));
};


/**
 * @param {?proto.commonmodule.VoltVarCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setVoltvaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 23, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearVoltvaroperation = function() {
  return this.setVoltvaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasVoltvaroperation = function() {
  return jspb.Message.getField(this, 23) != null;
};


/**
 * optional commonmodule.VoltWCSG voltWOperation = 24;
 * @return {?proto.commonmodule.VoltWCSG}
 */
proto.evsemodule.EVSEPointStatus.prototype.getVoltwoperation = function() {
  return /** @type{?proto.commonmodule.VoltWCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.VoltWCSG, 24));
};


/**
 * @param {?proto.commonmodule.VoltWCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setVoltwoperation = function(value) {
  return jspb.Message.setWrapperField(this, 24, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearVoltwoperation = function() {
  return this.setVoltwoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasVoltwoperation = function() {
  return jspb.Message.getField(this, 24) != null;
};


/**
 * optional commonmodule.WVarCSG wVarOperation = 25;
 * @return {?proto.commonmodule.WVarCSG}
 */
proto.evsemodule.EVSEPointStatus.prototype.getWvaroperation = function() {
  return /** @type{?proto.commonmodule.WVarCSG} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.WVarCSG, 25));
};


/**
 * @param {?proto.commonmodule.WVarCSG|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setWvaroperation = function(value) {
  return jspb.Message.setWrapperField(this, 25, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearWvaroperation = function() {
  return this.setWvaroperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasWvaroperation = function() {
  return jspb.Message.getField(this, 25) != null;
};


/**
 * optional commonmodule.WSPC wOperation = 26;
 * @return {?proto.commonmodule.WSPC}
 */
proto.evsemodule.EVSEPointStatus.prototype.getWoperation = function() {
  return /** @type{?proto.commonmodule.WSPC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.WSPC, 26));
};


/**
 * @param {?proto.commonmodule.WSPC|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setWoperation = function(value) {
  return jspb.Message.setWrapperField(this, 26, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearWoperation = function() {
  return this.setWoperation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasWoperation = function() {
  return jspb.Message.getField(this, 26) != null;
};


/**
 * optional commonmodule.StatusSPS noRestricEnable = 27;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EVSEPointStatus.prototype.getNorestricenable = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 27));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setNorestricenable = function(value) {
  return jspb.Message.setWrapperField(this, 27, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearNorestricenable = function() {
  return this.setNorestricenable(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasNorestricenable = function() {
  return jspb.Message.getField(this, 27) != null;
};


/**
 * optional commonmodule.StatusSPS chargeControlEnable = 28;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EVSEPointStatus.prototype.getChargecontrolenable = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 28));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
*/
proto.evsemodule.EVSEPointStatus.prototype.setChargecontrolenable = function(value) {
  return jspb.Message.setWrapperField(this, 28, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEPointStatus} returns this
 */
proto.evsemodule.EVSEPointStatus.prototype.clearChargecontrolenable = function() {
  return this.setChargecontrolenable(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEPointStatus.prototype.hasChargecontrolenable = function() {
  return jspb.Message.getField(this, 28) != null;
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
proto.evsemodule.Optional_EVACConnectionStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVACConnectionStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVACConnectionStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACConnectionStateKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVACConnectionStateKind}
 */
proto.evsemodule.Optional_EVACConnectionStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVACConnectionStateKind;
  return proto.evsemodule.Optional_EVACConnectionStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVACConnectionStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVACConnectionStateKind}
 */
proto.evsemodule.Optional_EVACConnectionStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVACConnectionStateKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVACConnectionStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVACConnectionStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVACConnectionStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACConnectionStateKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVACConnectionStateKind value = 1;
 * @return {!proto.evsemodule.EVACConnectionStateKind}
 */
proto.evsemodule.Optional_EVACConnectionStateKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVACConnectionStateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVACConnectionStateKind} value
 * @return {!proto.evsemodule.Optional_EVACConnectionStateKind} returns this
 */
proto.evsemodule.Optional_EVACConnectionStateKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVACConnectionStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVACConnectionStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACConnectionStateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVACConnectionStateKind;
  return proto.evsemodule.ENS_EVACConnectionStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVACConnectionStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVACConnectionStateKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVACConnectionStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVACConnectionStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACConnectionStateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind} returns this
*/
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind} returns this
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVACConnectionStateKind stVal = 2;
 * @return {!proto.evsemodule.EVACConnectionStateKind}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVACConnectionStateKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVACConnectionStateKind} value
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind} returns this
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind} returns this
*/
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACConnectionStateKind} returns this
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACConnectionStateKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVACPlugStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVACPlugStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVACPlugStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACPlugStateKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVACPlugStateKind}
 */
proto.evsemodule.Optional_EVACPlugStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVACPlugStateKind;
  return proto.evsemodule.Optional_EVACPlugStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVACPlugStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVACPlugStateKind}
 */
proto.evsemodule.Optional_EVACPlugStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVACPlugStateKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVACPlugStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVACPlugStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVACPlugStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACPlugStateKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVACPlugStateKind value = 1;
 * @return {!proto.evsemodule.EVACPlugStateKind}
 */
proto.evsemodule.Optional_EVACPlugStateKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVACPlugStateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVACPlugStateKind} value
 * @return {!proto.evsemodule.Optional_EVACPlugStateKind} returns this
 */
proto.evsemodule.Optional_EVACPlugStateKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVACPlugStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVACPlugStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVACPlugStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACPlugStateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind}
 */
proto.evsemodule.ENS_EVACPlugStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVACPlugStateKind;
  return proto.evsemodule.ENS_EVACPlugStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVACPlugStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind}
 */
proto.evsemodule.ENS_EVACPlugStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVACPlugStateKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVACPlugStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVACPlugStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVACPlugStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACPlugStateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind} returns this
*/
proto.evsemodule.ENS_EVACPlugStateKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVACPlugStateKind stVal = 2;
 * @return {!proto.evsemodule.EVACPlugStateKind}
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVACPlugStateKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVACPlugStateKind} value
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind} returns this
*/
proto.evsemodule.ENS_EVACPlugStateKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACPlugStateKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVACCableCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVACCableCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVACCableCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVACCableCapabilityKind}
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVACCableCapabilityKind;
  return proto.evsemodule.Optional_EVACCableCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVACCableCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVACCableCapabilityKind}
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVACCableCapabilityKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVACCableCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVACCableCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVACCableCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVACCableCapabilityKind value = 1;
 * @return {!proto.evsemodule.EVACCableCapabilityKind}
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVACCableCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVACCableCapabilityKind} value
 * @return {!proto.evsemodule.Optional_EVACCableCapabilityKind} returns this
 */
proto.evsemodule.Optional_EVACCableCapabilityKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVACCableCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVACCableCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVACCableCapabilityKind;
  return proto.evsemodule.ENS_EVACCableCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVACCableCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVACCableCapabilityKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVACCableCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVACCableCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind} returns this
*/
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVACCableCapabilityKind stVal = 2;
 * @return {!proto.evsemodule.EVACCableCapabilityKind}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVACCableCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVACCableCapabilityKind} value
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind} returns this
*/
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVACCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVACCableCapabilityKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVConnectionChargingKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVConnectionChargingKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVConnectionChargingKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVConnectionChargingKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVConnectionChargingKind}
 */
proto.evsemodule.Optional_EVConnectionChargingKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVConnectionChargingKind;
  return proto.evsemodule.Optional_EVConnectionChargingKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVConnectionChargingKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVConnectionChargingKind}
 */
proto.evsemodule.Optional_EVConnectionChargingKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVConnectionChargingKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVConnectionChargingKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVConnectionChargingKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVConnectionChargingKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVConnectionChargingKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVConnectionChargingKind value = 1;
 * @return {!proto.evsemodule.EVConnectionChargingKind}
 */
proto.evsemodule.Optional_EVConnectionChargingKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVConnectionChargingKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVConnectionChargingKind} value
 * @return {!proto.evsemodule.Optional_EVConnectionChargingKind} returns this
 */
proto.evsemodule.Optional_EVConnectionChargingKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVConnectionChargingKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVConnectionChargingKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVConnectionChargingKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVConnectionChargingKind;
  return proto.evsemodule.ENS_EVConnectionChargingKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVConnectionChargingKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVConnectionChargingKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVConnectionChargingKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVConnectionChargingKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVConnectionChargingKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind} returns this
*/
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind} returns this
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVConnectionChargingKind stVal = 2;
 * @return {!proto.evsemodule.EVConnectionChargingKind}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVConnectionChargingKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVConnectionChargingKind} value
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind} returns this
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind} returns this
*/
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVConnectionChargingKind} returns this
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVConnectionChargingKind.prototype.hasT = function() {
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
proto.evsemodule.EventAndStatusDEEV.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EventAndStatusDEEV.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EventAndStatusDEEV} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEEV.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforeventandstatus: (f = msg.getLogicalnodeforeventandstatus()) && commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.toObject(includeInstance, f),
evid: (f = msg.getEvid()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
emaid: (f = msg.getEmaid()) && google_protobuf_wrappers_pb.StringValue.toObject(includeInstance, f),
conntypsel: (f = msg.getConntypsel()) && proto.evsemodule.ENS_EVConnectionChargingKind.toObject(includeInstance, f),
dpttm: (f = msg.getDpttm()) && commonmodule_commonmodule_pb.ClearingTime.toObject(includeInstance, f),
whreq: (f = msg.getWhreq()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f),
whavail: (f = msg.getWhavail()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f),
soc: (f = msg.getSoc()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EventAndStatusDEEV}
 */
proto.evsemodule.EventAndStatusDEEV.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EventAndStatusDEEV;
  return proto.evsemodule.EventAndStatusDEEV.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EventAndStatusDEEV} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EventAndStatusDEEV}
 */
proto.evsemodule.EventAndStatusDEEV.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.deserializeBinaryFromReader);
      msg.setLogicalnodeforeventandstatus(value);
      break;
    case 2:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setEvid(value);
      break;
    case 3:
      var value = new google_protobuf_wrappers_pb.StringValue;
      reader.readMessage(value,google_protobuf_wrappers_pb.StringValue.deserializeBinaryFromReader);
      msg.setEmaid(value);
      break;
    case 4:
      var value = new proto.evsemodule.ENS_EVConnectionChargingKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVConnectionChargingKind.deserializeBinaryFromReader);
      msg.setConntypsel(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.ClearingTime;
      reader.readMessage(value,commonmodule_commonmodule_pb.ClearingTime.deserializeBinaryFromReader);
      msg.setDpttm(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setWhreq(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setWhavail(value);
      break;
    case 8:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setSoc(value);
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
proto.evsemodule.EventAndStatusDEEV.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EventAndStatusDEEV.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EventAndStatusDEEV} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEEV.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforeventandstatus();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.serializeBinaryToWriter
    );
  }
  f = message.getEvid();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getEmaid();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_wrappers_pb.StringValue.serializeBinaryToWriter
    );
  }
  f = message.getConntypsel();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.evsemodule.ENS_EVConnectionChargingKind.serializeBinaryToWriter
    );
  }
  f = message.getDpttm();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.ClearingTime.serializeBinaryToWriter
    );
  }
  f = message.getWhreq();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
  f = message.getWhavail();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
  f = message.getSoc();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForEventAndStatus logicalNodeForEventAndStatus = 1;
 * @return {?proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getLogicalnodeforeventandstatus = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForEventAndStatus} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForEventAndStatus|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setLogicalnodeforeventandstatus = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearLogicalnodeforeventandstatus = function() {
  return this.setLogicalnodeforeventandstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasLogicalnodeforeventandstatus = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.StringValue EVId = 2;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getEvid = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 2));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setEvid = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearEvid = function() {
  return this.setEvid(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasEvid = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.StringValue EMAId = 3;
 * @return {?proto.google.protobuf.StringValue}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getEmaid = function() {
  return /** @type{?proto.google.protobuf.StringValue} */ (
    jspb.Message.getWrapperField(this, google_protobuf_wrappers_pb.StringValue, 3));
};


/**
 * @param {?proto.google.protobuf.StringValue|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setEmaid = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearEmaid = function() {
  return this.setEmaid(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasEmaid = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ENS_EVConnectionChargingKind ConnTypSel = 4;
 * @return {?proto.evsemodule.ENS_EVConnectionChargingKind}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getConntypsel = function() {
  return /** @type{?proto.evsemodule.ENS_EVConnectionChargingKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVConnectionChargingKind, 4));
};


/**
 * @param {?proto.evsemodule.ENS_EVConnectionChargingKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setConntypsel = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearConntypsel = function() {
  return this.setConntypsel(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasConntypsel = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.ClearingTime DptTm = 5;
 * @return {?proto.commonmodule.ClearingTime}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getDpttm = function() {
  return /** @type{?proto.commonmodule.ClearingTime} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ClearingTime, 5));
};


/**
 * @param {?proto.commonmodule.ClearingTime|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setDpttm = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearDpttm = function() {
  return this.setDpttm(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasDpttm = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.MV WHReq = 6;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getWhreq = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 6));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setWhreq = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearWhreq = function() {
  return this.setWhreq(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasWhreq = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional commonmodule.MV WHAvail = 7;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getWhavail = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 7));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setWhavail = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearWhavail = function() {
  return this.setWhavail(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasWhavail = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional commonmodule.MV Soc = 8;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.getSoc = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 8));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
*/
proto.evsemodule.EventAndStatusDEEV.prototype.setSoc = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEEV} returns this
 */
proto.evsemodule.EventAndStatusDEEV.prototype.clearSoc = function() {
  return this.setSoc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEEV.prototype.hasSoc = function() {
  return jspb.Message.getField(this, 8) != null;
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
proto.evsemodule.EventAndStatusDEAO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EventAndStatusDEAO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EventAndStatusDEAO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEAO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforeventandstatus: (f = msg.getLogicalnodeforeventandstatus()) && commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.toObject(includeInstance, f),
eventandstatusdeev: (f = msg.getEventandstatusdeev()) && proto.evsemodule.EventAndStatusDEEV.toObject(includeInstance, f),
digcomm: (f = msg.getDigcomm()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
connst: (f = msg.getConnst()) && proto.evsemodule.ENS_EVACConnectionStateKind.toObject(includeInstance, f),
plgstac: (f = msg.getPlgstac()) && proto.evsemodule.ENS_EVACPlugStateKind.toObject(includeInstance, f),
cabrtgac: (f = msg.getCabrtgac()) && proto.evsemodule.ENS_EVACCableCapabilityKind.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EventAndStatusDEAO}
 */
proto.evsemodule.EventAndStatusDEAO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EventAndStatusDEAO;
  return proto.evsemodule.EventAndStatusDEAO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EventAndStatusDEAO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EventAndStatusDEAO}
 */
proto.evsemodule.EventAndStatusDEAO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.deserializeBinaryFromReader);
      msg.setLogicalnodeforeventandstatus(value);
      break;
    case 2:
      var value = new proto.evsemodule.EventAndStatusDEEV;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDEEV.deserializeBinaryFromReader);
      msg.setEventandstatusdeev(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setDigcomm(value);
      break;
    case 4:
      var value = new proto.evsemodule.ENS_EVACConnectionStateKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVACConnectionStateKind.deserializeBinaryFromReader);
      msg.setConnst(value);
      break;
    case 5:
      var value = new proto.evsemodule.ENS_EVACPlugStateKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVACPlugStateKind.deserializeBinaryFromReader);
      msg.setPlgstac(value);
      break;
    case 6:
      var value = new proto.evsemodule.ENS_EVACCableCapabilityKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVACCableCapabilityKind.deserializeBinaryFromReader);
      msg.setCabrtgac(value);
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
proto.evsemodule.EventAndStatusDEAO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EventAndStatusDEAO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EventAndStatusDEAO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEAO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforeventandstatus();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EventAndStatusDEEV.serializeBinaryToWriter
    );
  }
  f = message.getDigcomm();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getConnst();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.evsemodule.ENS_EVACConnectionStateKind.serializeBinaryToWriter
    );
  }
  f = message.getPlgstac();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.evsemodule.ENS_EVACPlugStateKind.serializeBinaryToWriter
    );
  }
  f = message.getCabrtgac();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.evsemodule.ENS_EVACCableCapabilityKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForEventAndStatus logicalNodeForEventAndStatus = 1;
 * @return {?proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getLogicalnodeforeventandstatus = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForEventAndStatus} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForEventAndStatus|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setLogicalnodeforeventandstatus = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearLogicalnodeforeventandstatus = function() {
  return this.setLogicalnodeforeventandstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasLogicalnodeforeventandstatus = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EventAndStatusDEEV eventAndStatusDEEV = 2;
 * @return {?proto.evsemodule.EventAndStatusDEEV}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getEventandstatusdeev = function() {
  return /** @type{?proto.evsemodule.EventAndStatusDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EventAndStatusDEEV, 2));
};


/**
 * @param {?proto.evsemodule.EventAndStatusDEEV|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setEventandstatusdeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearEventandstatusdeev = function() {
  return this.setEventandstatusdeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasEventandstatusdeev = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional commonmodule.StatusSPS DigComm = 3;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getDigcomm = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 3));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setDigcomm = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearDigcomm = function() {
  return this.setDigcomm(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasDigcomm = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ENS_EVACConnectionStateKind ConnSt = 4;
 * @return {?proto.evsemodule.ENS_EVACConnectionStateKind}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getConnst = function() {
  return /** @type{?proto.evsemodule.ENS_EVACConnectionStateKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVACConnectionStateKind, 4));
};


/**
 * @param {?proto.evsemodule.ENS_EVACConnectionStateKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setConnst = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearConnst = function() {
  return this.setConnst(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasConnst = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional ENS_EVACPlugStateKind PlgStAC = 5;
 * @return {?proto.evsemodule.ENS_EVACPlugStateKind}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getPlgstac = function() {
  return /** @type{?proto.evsemodule.ENS_EVACPlugStateKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVACPlugStateKind, 5));
};


/**
 * @param {?proto.evsemodule.ENS_EVACPlugStateKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setPlgstac = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearPlgstac = function() {
  return this.setPlgstac(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasPlgstac = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional ENS_EVACCableCapabilityKind CabRtgAC = 6;
 * @return {?proto.evsemodule.ENS_EVACCableCapabilityKind}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.getCabrtgac = function() {
  return /** @type{?proto.evsemodule.ENS_EVACCableCapabilityKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVACCableCapabilityKind, 6));
};


/**
 * @param {?proto.evsemodule.ENS_EVACCableCapabilityKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
*/
proto.evsemodule.EventAndStatusDEAO.prototype.setCabrtgac = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEAO} returns this
 */
proto.evsemodule.EventAndStatusDEAO.prototype.clearCabrtgac = function() {
  return this.setCabrtgac(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEAO.prototype.hasCabrtgac = function() {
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
proto.evsemodule.Optional_EVDCCableCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVDCCableCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVDCCableCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVDCCableCapabilityKind}
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVDCCableCapabilityKind;
  return proto.evsemodule.Optional_EVDCCableCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVDCCableCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVDCCableCapabilityKind}
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVDCCableCapabilityKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVDCCableCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVDCCableCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVDCCableCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVDCCableCapabilityKind value = 1;
 * @return {!proto.evsemodule.EVDCCableCapabilityKind}
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVDCCableCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVDCCableCapabilityKind} value
 * @return {!proto.evsemodule.Optional_EVDCCableCapabilityKind} returns this
 */
proto.evsemodule.Optional_EVDCCableCapabilityKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVDCCableCapabilityKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVDCCableCapabilityKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVDCCableCapabilityKind;
  return proto.evsemodule.ENS_EVDCCableCapabilityKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVDCCableCapabilityKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVDCCableCapabilityKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVDCCableCapabilityKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVDCCableCapabilityKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind} returns this
*/
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVDCCableCapabilityKind stVal = 2;
 * @return {!proto.evsemodule.EVDCCableCapabilityKind}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVDCCableCapabilityKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVDCCableCapabilityKind} value
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind} returns this
*/
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCCableCapabilityKind} returns this
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCCableCapabilityKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVDCConnectionStateAKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVDCConnectionStateAKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateAKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateAKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVDCConnectionStateAKind;
  return proto.evsemodule.Optional_EVDCConnectionStateAKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateAKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateAKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVDCConnectionStateAKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVDCConnectionStateAKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVDCConnectionStateAKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateAKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVDCConnectionStateAKind value = 1;
 * @return {!proto.evsemodule.EVDCConnectionStateAKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVDCConnectionStateAKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVDCConnectionStateAKind} value
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateAKind} returns this
 */
proto.evsemodule.Optional_EVDCConnectionStateAKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVDCConnectionStateAKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateAKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVDCConnectionStateAKind;
  return proto.evsemodule.ENS_EVDCConnectionStateAKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateAKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVDCConnectionStateAKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVDCConnectionStateAKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateAKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind} returns this
*/
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVDCConnectionStateAKind stVal = 2;
 * @return {!proto.evsemodule.EVDCConnectionStateAKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVDCConnectionStateAKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVDCConnectionStateAKind} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind} returns this
*/
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateAKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCConnectionStateAKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVDCConnectionStateCKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVDCConnectionStateCKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateCKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateCKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVDCConnectionStateCKind;
  return proto.evsemodule.Optional_EVDCConnectionStateCKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateCKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateCKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVDCConnectionStateCKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVDCConnectionStateCKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVDCConnectionStateCKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVDCConnectionStateCKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVDCConnectionStateCKind value = 1;
 * @return {!proto.evsemodule.EVDCConnectionStateCKind}
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVDCConnectionStateCKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVDCConnectionStateCKind} value
 * @return {!proto.evsemodule.Optional_EVDCConnectionStateCKind} returns this
 */
proto.evsemodule.Optional_EVDCConnectionStateCKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVDCConnectionStateCKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateCKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVDCConnectionStateCKind;
  return proto.evsemodule.ENS_EVDCConnectionStateCKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateCKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVDCConnectionStateCKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVDCConnectionStateCKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVDCConnectionStateCKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind} returns this
*/
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVDCConnectionStateCKind stVal = 2;
 * @return {!proto.evsemodule.EVDCConnectionStateCKind}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVDCConnectionStateCKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVDCConnectionStateCKind} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind} returns this
*/
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCConnectionStateCKind} returns this
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCConnectionStateCKind.prototype.hasT = function() {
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
proto.evsemodule.Optional_EVDCPlugStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.Optional_EVDCPlugStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.Optional_EVDCPlugStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCPlugStateKind.toObject = function(includeInstance, msg) {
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
 * @return {!proto.evsemodule.Optional_EVDCPlugStateKind}
 */
proto.evsemodule.Optional_EVDCPlugStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.Optional_EVDCPlugStateKind;
  return proto.evsemodule.Optional_EVDCPlugStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.Optional_EVDCPlugStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.Optional_EVDCPlugStateKind}
 */
proto.evsemodule.Optional_EVDCPlugStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {!proto.evsemodule.EVDCPlugStateKind} */ (reader.readEnum());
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
proto.evsemodule.Optional_EVDCPlugStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.Optional_EVDCPlugStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.Optional_EVDCPlugStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.Optional_EVDCPlugStateKind.serializeBinaryToWriter = function(message, writer) {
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
 * optional EVDCPlugStateKind value = 1;
 * @return {!proto.evsemodule.EVDCPlugStateKind}
 */
proto.evsemodule.Optional_EVDCPlugStateKind.prototype.getValue = function() {
  return /** @type {!proto.evsemodule.EVDCPlugStateKind} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {!proto.evsemodule.EVDCPlugStateKind} value
 * @return {!proto.evsemodule.Optional_EVDCPlugStateKind} returns this
 */
proto.evsemodule.Optional_EVDCPlugStateKind.prototype.setValue = function(value) {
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
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ENS_EVDCPlugStateKind.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ENS_EVDCPlugStateKind} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCPlugStateKind.toObject = function(includeInstance, msg) {
  var f, obj = {
q: (f = msg.getQ()) && commonmodule_commonmodule_pb.Quality.toObject(includeInstance, f),
stval: jspb.Message.getFieldWithDefault(msg, 2, 0),
t: (f = msg.getT()) && commonmodule_commonmodule_pb.Timestamp.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ENS_EVDCPlugStateKind;
  return proto.evsemodule.ENS_EVDCPlugStateKind.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ENS_EVDCPlugStateKind} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.Quality;
      reader.readMessage(value,commonmodule_commonmodule_pb.Quality.deserializeBinaryFromReader);
      msg.setQ(value);
      break;
    case 2:
      var value = /** @type {!proto.evsemodule.EVDCPlugStateKind} */ (reader.readEnum());
      msg.setStval(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.Timestamp;
      reader.readMessage(value,commonmodule_commonmodule_pb.Timestamp.deserializeBinaryFromReader);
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
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ENS_EVDCPlugStateKind.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ENS_EVDCPlugStateKind} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ENS_EVDCPlugStateKind.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getQ();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.Quality.serializeBinaryToWriter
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
      commonmodule_commonmodule_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.Quality q = 1;
 * @return {?proto.commonmodule.Quality}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.getQ = function() {
  return /** @type{?proto.commonmodule.Quality} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Quality, 1));
};


/**
 * @param {?proto.commonmodule.Quality|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind} returns this
*/
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.setQ = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.clearQ = function() {
  return this.setQ(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.hasQ = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVDCPlugStateKind stVal = 2;
 * @return {!proto.evsemodule.EVDCPlugStateKind}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.getStval = function() {
  return /** @type {!proto.evsemodule.EVDCPlugStateKind} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {!proto.evsemodule.EVDCPlugStateKind} value
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.setStval = function(value) {
  return jspb.Message.setProto3EnumField(this, 2, value);
};


/**
 * optional commonmodule.Timestamp t = 3;
 * @return {?proto.commonmodule.Timestamp}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.getT = function() {
  return /** @type{?proto.commonmodule.Timestamp} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.Timestamp, 3));
};


/**
 * @param {?proto.commonmodule.Timestamp|undefined} value
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind} returns this
*/
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.setT = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ENS_EVDCPlugStateKind} returns this
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.clearT = function() {
  return this.setT(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ENS_EVDCPlugStateKind.prototype.hasT = function() {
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
proto.evsemodule.EventAndStatusDEDO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EventAndStatusDEDO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EventAndStatusDEDO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEDO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforeventandstatus: (f = msg.getLogicalnodeforeventandstatus()) && commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.toObject(includeInstance, f),
eventandstatusdeev: (f = msg.getEventandstatusdeev()) && proto.evsemodule.EventAndStatusDEEV.toObject(includeInstance, f),
cabrtgdc: (f = msg.getCabrtgdc()) && proto.evsemodule.ENS_EVDCCableCapabilityKind.toObject(includeInstance, f),
connsta: (f = msg.getConnsta()) && proto.evsemodule.ENS_EVDCConnectionStateAKind.toObject(includeInstance, f),
connstc: (f = msg.getConnstc()) && proto.evsemodule.ENS_EVDCConnectionStateCKind.toObject(includeInstance, f),
plgstdc: (f = msg.getPlgstdc()) && proto.evsemodule.ENS_EVDCPlugStateKind.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EventAndStatusDEDO}
 */
proto.evsemodule.EventAndStatusDEDO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EventAndStatusDEDO;
  return proto.evsemodule.EventAndStatusDEDO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EventAndStatusDEDO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EventAndStatusDEDO}
 */
proto.evsemodule.EventAndStatusDEDO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.deserializeBinaryFromReader);
      msg.setLogicalnodeforeventandstatus(value);
      break;
    case 2:
      var value = new proto.evsemodule.EventAndStatusDEEV;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDEEV.deserializeBinaryFromReader);
      msg.setEventandstatusdeev(value);
      break;
    case 3:
      var value = new proto.evsemodule.ENS_EVDCCableCapabilityKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVDCCableCapabilityKind.deserializeBinaryFromReader);
      msg.setCabrtgdc(value);
      break;
    case 4:
      var value = new proto.evsemodule.ENS_EVDCConnectionStateAKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVDCConnectionStateAKind.deserializeBinaryFromReader);
      msg.setConnsta(value);
      break;
    case 5:
      var value = new proto.evsemodule.ENS_EVDCConnectionStateCKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVDCConnectionStateCKind.deserializeBinaryFromReader);
      msg.setConnstc(value);
      break;
    case 6:
      var value = new proto.evsemodule.ENS_EVDCPlugStateKind;
      reader.readMessage(value,proto.evsemodule.ENS_EVDCPlugStateKind.deserializeBinaryFromReader);
      msg.setPlgstdc(value);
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
proto.evsemodule.EventAndStatusDEDO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EventAndStatusDEDO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EventAndStatusDEDO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDEDO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforeventandstatus();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EventAndStatusDEEV.serializeBinaryToWriter
    );
  }
  f = message.getCabrtgdc();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.ENS_EVDCCableCapabilityKind.serializeBinaryToWriter
    );
  }
  f = message.getConnsta();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.evsemodule.ENS_EVDCConnectionStateAKind.serializeBinaryToWriter
    );
  }
  f = message.getConnstc();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.evsemodule.ENS_EVDCConnectionStateCKind.serializeBinaryToWriter
    );
  }
  f = message.getPlgstdc();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      proto.evsemodule.ENS_EVDCPlugStateKind.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForEventAndStatus logicalNodeForEventAndStatus = 1;
 * @return {?proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getLogicalnodeforeventandstatus = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForEventAndStatus} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForEventAndStatus|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setLogicalnodeforeventandstatus = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearLogicalnodeforeventandstatus = function() {
  return this.setLogicalnodeforeventandstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasLogicalnodeforeventandstatus = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EventAndStatusDEEV eventAndStatusDEEV = 2;
 * @return {?proto.evsemodule.EventAndStatusDEEV}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getEventandstatusdeev = function() {
  return /** @type{?proto.evsemodule.EventAndStatusDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EventAndStatusDEEV, 2));
};


/**
 * @param {?proto.evsemodule.EventAndStatusDEEV|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setEventandstatusdeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearEventandstatusdeev = function() {
  return this.setEventandstatusdeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasEventandstatusdeev = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ENS_EVDCCableCapabilityKind CabRtgDC = 3;
 * @return {?proto.evsemodule.ENS_EVDCCableCapabilityKind}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getCabrtgdc = function() {
  return /** @type{?proto.evsemodule.ENS_EVDCCableCapabilityKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVDCCableCapabilityKind, 3));
};


/**
 * @param {?proto.evsemodule.ENS_EVDCCableCapabilityKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setCabrtgdc = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearCabrtgdc = function() {
  return this.setCabrtgdc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasCabrtgdc = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional ENS_EVDCConnectionStateAKind ConnStA = 4;
 * @return {?proto.evsemodule.ENS_EVDCConnectionStateAKind}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getConnsta = function() {
  return /** @type{?proto.evsemodule.ENS_EVDCConnectionStateAKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVDCConnectionStateAKind, 4));
};


/**
 * @param {?proto.evsemodule.ENS_EVDCConnectionStateAKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setConnsta = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearConnsta = function() {
  return this.setConnsta(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasConnsta = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional ENS_EVDCConnectionStateCKind ConnStC = 5;
 * @return {?proto.evsemodule.ENS_EVDCConnectionStateCKind}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getConnstc = function() {
  return /** @type{?proto.evsemodule.ENS_EVDCConnectionStateCKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVDCConnectionStateCKind, 5));
};


/**
 * @param {?proto.evsemodule.ENS_EVDCConnectionStateCKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setConnstc = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearConnstc = function() {
  return this.setConnstc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasConnstc = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional ENS_EVDCPlugStateKind PlgStDC = 6;
 * @return {?proto.evsemodule.ENS_EVDCPlugStateKind}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.getPlgstdc = function() {
  return /** @type{?proto.evsemodule.ENS_EVDCPlugStateKind} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ENS_EVDCPlugStateKind, 6));
};


/**
 * @param {?proto.evsemodule.ENS_EVDCPlugStateKind|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
*/
proto.evsemodule.EventAndStatusDEDO.prototype.setPlgstdc = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDEDO} returns this
 */
proto.evsemodule.EventAndStatusDEDO.prototype.clearPlgstdc = function() {
  return this.setPlgstdc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDEDO.prototype.hasPlgstdc = function() {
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
proto.evsemodule.EventAndStatusDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EventAndStatusDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EventAndStatusDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnodeforeventandstatus: (f = msg.getLogicalnodeforeventandstatus()) && commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.toObject(includeInstance, f),
eventandstatusdeao: (f = msg.getEventandstatusdeao()) && proto.evsemodule.EventAndStatusDEAO.toObject(includeInstance, f),
eventandstatusdedo: (f = msg.getEventandstatusdedo()) && proto.evsemodule.EventAndStatusDEDO.toObject(includeInstance, f),
isotestflt: (f = msg.getIsotestflt()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
sctestflt: (f = msg.getSctestflt()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
digcommlos: (f = msg.getDigcommlos()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
wlddet: (f = msg.getWlddet()) && commonmodule_commonmodule_pb.StatusSPS.toObject(includeInstance, f),
pointstatus: (f = msg.getPointstatus()) && proto.evsemodule.EVSEPointStatus.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EventAndStatusDESE}
 */
proto.evsemodule.EventAndStatusDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EventAndStatusDESE;
  return proto.evsemodule.EventAndStatusDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EventAndStatusDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EventAndStatusDESE}
 */
proto.evsemodule.EventAndStatusDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.deserializeBinaryFromReader);
      msg.setLogicalnodeforeventandstatus(value);
      break;
    case 2:
      var value = new proto.evsemodule.EventAndStatusDEAO;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDEAO.deserializeBinaryFromReader);
      msg.setEventandstatusdeao(value);
      break;
    case 3:
      var value = new proto.evsemodule.EventAndStatusDEDO;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDEDO.deserializeBinaryFromReader);
      msg.setEventandstatusdedo(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setIsotestflt(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setSctestflt(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setDigcommlos(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.StatusSPS;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusSPS.deserializeBinaryFromReader);
      msg.setWlddet(value);
      break;
    case 8:
      var value = new proto.evsemodule.EVSEPointStatus;
      reader.readMessage(value,proto.evsemodule.EVSEPointStatus.deserializeBinaryFromReader);
      msg.setPointstatus(value);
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
proto.evsemodule.EventAndStatusDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EventAndStatusDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EventAndStatusDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EventAndStatusDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnodeforeventandstatus();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdeao();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EventAndStatusDEAO.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdedo();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EventAndStatusDEDO.serializeBinaryToWriter
    );
  }
  f = message.getIsotestflt();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getSctestflt();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getDigcommlos();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getWlddet();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.StatusSPS.serializeBinaryToWriter
    );
  }
  f = message.getPointstatus();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.evsemodule.EVSEPointStatus.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNodeForEventAndStatus logicalNodeForEventAndStatus = 1;
 * @return {?proto.commonmodule.LogicalNodeForEventAndStatus}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getLogicalnodeforeventandstatus = function() {
  return /** @type{?proto.commonmodule.LogicalNodeForEventAndStatus} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNodeForEventAndStatus|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setLogicalnodeforeventandstatus = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearLogicalnodeforeventandstatus = function() {
  return this.setLogicalnodeforeventandstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasLogicalnodeforeventandstatus = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EventAndStatusDEAO eventAndStatusDEAO = 2;
 * @return {?proto.evsemodule.EventAndStatusDEAO}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getEventandstatusdeao = function() {
  return /** @type{?proto.evsemodule.EventAndStatusDEAO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EventAndStatusDEAO, 2));
};


/**
 * @param {?proto.evsemodule.EventAndStatusDEAO|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setEventandstatusdeao = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearEventandstatusdeao = function() {
  return this.setEventandstatusdeao(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasEventandstatusdeao = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EventAndStatusDEDO eventAndStatusDEDO = 3;
 * @return {?proto.evsemodule.EventAndStatusDEDO}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getEventandstatusdedo = function() {
  return /** @type{?proto.evsemodule.EventAndStatusDEDO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EventAndStatusDEDO, 3));
};


/**
 * @param {?proto.evsemodule.EventAndStatusDEDO|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setEventandstatusdedo = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearEventandstatusdedo = function() {
  return this.setEventandstatusdedo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasEventandstatusdedo = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.StatusSPS IsoTestFlt = 4;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getIsotestflt = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 4));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setIsotestflt = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearIsotestflt = function() {
  return this.setIsotestflt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasIsotestflt = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.StatusSPS ScTestFlt = 5;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getSctestflt = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 5));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setSctestflt = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearSctestflt = function() {
  return this.setSctestflt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasSctestflt = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.StatusSPS DigCommLos = 6;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getDigcommlos = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 6));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setDigcommlos = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearDigcommlos = function() {
  return this.setDigcommlos(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasDigcommlos = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional commonmodule.StatusSPS WldDet = 7;
 * @return {?proto.commonmodule.StatusSPS}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getWlddet = function() {
  return /** @type{?proto.commonmodule.StatusSPS} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusSPS, 7));
};


/**
 * @param {?proto.commonmodule.StatusSPS|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setWlddet = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearWlddet = function() {
  return this.setWlddet(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasWlddet = function() {
  return jspb.Message.getField(this, 7) != null;
};


/**
 * optional EVSEPointStatus PointStatus = 8;
 * @return {?proto.evsemodule.EVSEPointStatus}
 */
proto.evsemodule.EventAndStatusDESE.prototype.getPointstatus = function() {
  return /** @type{?proto.evsemodule.EVSEPointStatus} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEPointStatus, 8));
};


/**
 * @param {?proto.evsemodule.EVSEPointStatus|undefined} value
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
*/
proto.evsemodule.EventAndStatusDESE.prototype.setPointstatus = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EventAndStatusDESE} returns this
 */
proto.evsemodule.EventAndStatusDESE.prototype.clearPointstatus = function() {
  return this.setPointstatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EventAndStatusDESE.prototype.hasPointstatus = function() {
  return jspb.Message.getField(this, 8) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSEEvent.repeatedFields_ = [2];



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
proto.evsemodule.EVSEEvent.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEEvent.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEEvent} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEEvent.toObject = function(includeInstance, msg) {
  var f, obj = {
eventvalue: (f = msg.getEventvalue()) && commonmodule_commonmodule_pb.EventValue.toObject(includeInstance, f),
eventandstatusdeseList: jspb.Message.toObjectList(msg.getEventandstatusdeseList(),
    proto.evsemodule.EventAndStatusDESE.toObject, includeInstance)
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
 * @return {!proto.evsemodule.EVSEEvent}
 */
proto.evsemodule.EVSEEvent.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEEvent;
  return proto.evsemodule.EVSEEvent.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEEvent} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEEvent}
 */
proto.evsemodule.EVSEEvent.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.EventValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.EventValue.deserializeBinaryFromReader);
      msg.setEventvalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.EventAndStatusDESE;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDESE.deserializeBinaryFromReader);
      msg.addEventandstatusdese(value);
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
proto.evsemodule.EVSEEvent.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEEvent.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEEvent} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEEvent.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getEventvalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.EventValue.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.EventAndStatusDESE.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.EventValue eventValue = 1;
 * @return {?proto.commonmodule.EventValue}
 */
proto.evsemodule.EVSEEvent.prototype.getEventvalue = function() {
  return /** @type{?proto.commonmodule.EventValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.EventValue, 1));
};


/**
 * @param {?proto.commonmodule.EventValue|undefined} value
 * @return {!proto.evsemodule.EVSEEvent} returns this
*/
proto.evsemodule.EVSEEvent.prototype.setEventvalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEEvent} returns this
 */
proto.evsemodule.EVSEEvent.prototype.clearEventvalue = function() {
  return this.setEventvalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEEvent.prototype.hasEventvalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated EventAndStatusDESE eventAndStatusDESE = 2;
 * @return {!Array<!proto.evsemodule.EventAndStatusDESE>}
 */
proto.evsemodule.EVSEEvent.prototype.getEventandstatusdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.EventAndStatusDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.EventAndStatusDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.EventAndStatusDESE>} value
 * @return {!proto.evsemodule.EVSEEvent} returns this
*/
proto.evsemodule.EVSEEvent.prototype.setEventandstatusdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.EventAndStatusDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.EventAndStatusDESE}
 */
proto.evsemodule.EVSEEvent.prototype.addEventandstatusdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.EventAndStatusDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSEEvent} returns this
 */
proto.evsemodule.EVSEEvent.prototype.clearEventandstatusdeseList = function() {
  return this.setEventandstatusdeseList([]);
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
proto.evsemodule.EVSEEventProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEEventProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEEventProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEEventProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
eventmessageinfo: (f = msg.getEventmessageinfo()) && commonmodule_commonmodule_pb.EventMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evseevent: (f = msg.getEvseevent()) && proto.evsemodule.EVSEEvent.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEEventProfile}
 */
proto.evsemodule.EVSEEventProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEEventProfile;
  return proto.evsemodule.EVSEEventProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEEventProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEEventProfile}
 */
proto.evsemodule.EVSEEventProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.EventMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.EventMessageInfo.deserializeBinaryFromReader);
      msg.setEventmessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEEvent;
      reader.readMessage(value,proto.evsemodule.EVSEEvent.deserializeBinaryFromReader);
      msg.setEvseevent(value);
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
proto.evsemodule.EVSEEventProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEEventProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEEventProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEEventProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getEventmessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.EventMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvseevent();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEEvent.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.EventMessageInfo eventMessageInfo = 1;
 * @return {?proto.commonmodule.EventMessageInfo}
 */
proto.evsemodule.EVSEEventProfile.prototype.getEventmessageinfo = function() {
  return /** @type{?proto.commonmodule.EventMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.EventMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.EventMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
*/
proto.evsemodule.EVSEEventProfile.prototype.setEventmessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
 */
proto.evsemodule.EVSEEventProfile.prototype.clearEventmessageinfo = function() {
  return this.setEventmessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEEventProfile.prototype.hasEventmessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSEEventProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
*/
proto.evsemodule.EVSEEventProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
 */
proto.evsemodule.EVSEEventProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEEventProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSEEvent evseEvent = 3;
 * @return {?proto.evsemodule.EVSEEvent}
 */
proto.evsemodule.EVSEEventProfile.prototype.getEvseevent = function() {
  return /** @type{?proto.evsemodule.EVSEEvent} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEEvent, 3));
};


/**
 * @param {?proto.evsemodule.EVSEEvent|undefined} value
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
*/
proto.evsemodule.EVSEEventProfile.prototype.setEvseevent = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEEventProfile} returns this
 */
proto.evsemodule.EVSEEventProfile.prototype.clearEvseevent = function() {
  return this.setEvseevent(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEEventProfile.prototype.hasEvseevent = function() {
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
proto.evsemodule.ReadingDEEV.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ReadingDEEV.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ReadingDEEV} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEEV.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
soc: (f = msg.getSoc()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ReadingDEEV}
 */
proto.evsemodule.ReadingDEEV.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ReadingDEEV;
  return proto.evsemodule.ReadingDEEV.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ReadingDEEV} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ReadingDEEV}
 */
proto.evsemodule.ReadingDEEV.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setSoc(value);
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
proto.evsemodule.ReadingDEEV.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ReadingDEEV.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ReadingDEEV} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEEV.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getSoc();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.ReadingDEEV.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.ReadingDEEV} returns this
*/
proto.evsemodule.ReadingDEEV.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEEV} returns this
 */
proto.evsemodule.ReadingDEEV.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEEV.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.MV Soc = 2;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.ReadingDEEV.prototype.getSoc = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 2));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.ReadingDEEV} returns this
*/
proto.evsemodule.ReadingDEEV.prototype.setSoc = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEEV} returns this
 */
proto.evsemodule.ReadingDEEV.prototype.clearSoc = function() {
  return this.setSoc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEEV.prototype.hasSoc = function() {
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
proto.evsemodule.ReadingDEAO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ReadingDEAO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ReadingDEAO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEAO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
readingdeev: (f = msg.getReadingdeev()) && proto.evsemodule.ReadingDEEV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ReadingDEAO}
 */
proto.evsemodule.ReadingDEAO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ReadingDEAO;
  return proto.evsemodule.ReadingDEAO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ReadingDEAO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ReadingDEAO}
 */
proto.evsemodule.ReadingDEAO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.evsemodule.ReadingDEEV;
      reader.readMessage(value,proto.evsemodule.ReadingDEEV.deserializeBinaryFromReader);
      msg.setReadingdeev(value);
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
proto.evsemodule.ReadingDEAO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ReadingDEAO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ReadingDEAO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEAO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getReadingdeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.ReadingDEEV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.ReadingDEAO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.ReadingDEAO} returns this
*/
proto.evsemodule.ReadingDEAO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEAO} returns this
 */
proto.evsemodule.ReadingDEAO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEAO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ReadingDEEV readingDEEV = 2;
 * @return {?proto.evsemodule.ReadingDEEV}
 */
proto.evsemodule.ReadingDEAO.prototype.getReadingdeev = function() {
  return /** @type{?proto.evsemodule.ReadingDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ReadingDEEV, 2));
};


/**
 * @param {?proto.evsemodule.ReadingDEEV|undefined} value
 * @return {!proto.evsemodule.ReadingDEAO} returns this
*/
proto.evsemodule.ReadingDEAO.prototype.setReadingdeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEAO} returns this
 */
proto.evsemodule.ReadingDEAO.prototype.clearReadingdeev = function() {
  return this.setReadingdeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEAO.prototype.hasReadingdeev = function() {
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
proto.evsemodule.ReadingDEDO.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.ReadingDEDO.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.ReadingDEDO} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEDO.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
readingdeev: (f = msg.getReadingdeev()) && proto.evsemodule.ReadingDEEV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.ReadingDEDO}
 */
proto.evsemodule.ReadingDEDO.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.ReadingDEDO;
  return proto.evsemodule.ReadingDEDO.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.ReadingDEDO} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.ReadingDEDO}
 */
proto.evsemodule.ReadingDEDO.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.evsemodule.ReadingDEEV;
      reader.readMessage(value,proto.evsemodule.ReadingDEEV.deserializeBinaryFromReader);
      msg.setReadingdeev(value);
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
proto.evsemodule.ReadingDEDO.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.ReadingDEDO.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.ReadingDEDO} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.ReadingDEDO.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getReadingdeev();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.ReadingDEEV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.ReadingDEDO.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.ReadingDEDO} returns this
*/
proto.evsemodule.ReadingDEDO.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEDO} returns this
 */
proto.evsemodule.ReadingDEDO.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEDO.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ReadingDEEV readingDEEV = 2;
 * @return {?proto.evsemodule.ReadingDEEV}
 */
proto.evsemodule.ReadingDEDO.prototype.getReadingdeev = function() {
  return /** @type{?proto.evsemodule.ReadingDEEV} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ReadingDEEV, 2));
};


/**
 * @param {?proto.evsemodule.ReadingDEEV|undefined} value
 * @return {!proto.evsemodule.ReadingDEDO} returns this
*/
proto.evsemodule.ReadingDEDO.prototype.setReadingdeev = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.ReadingDEDO} returns this
 */
proto.evsemodule.ReadingDEDO.prototype.clearReadingdeev = function() {
  return this.setReadingdeev(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.ReadingDEDO.prototype.hasReadingdeev = function() {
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
proto.evsemodule.EVSEReadingDESE.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEReadingDESE.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEReadingDESE} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReadingDESE.toObject = function(includeInstance, msg) {
  var f, obj = {
logicalnode: (f = msg.getLogicalnode()) && commonmodule_commonmodule_pb.LogicalNode.toObject(includeInstance, f),
readingdeao: (f = msg.getReadingdeao()) && proto.evsemodule.ReadingDEAO.toObject(includeInstance, f),
readingdedo: (f = msg.getReadingdedo()) && proto.evsemodule.ReadingDEDO.toObject(includeInstance, f),
chav: (f = msg.getChav()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f),
chaa: (f = msg.getChaa()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f),
chaw: (f = msg.getChaw()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f),
chawh: (f = msg.getChawh()) && commonmodule_commonmodule_pb.MV.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEReadingDESE}
 */
proto.evsemodule.EVSEReadingDESE.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEReadingDESE;
  return proto.evsemodule.EVSEReadingDESE.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEReadingDESE} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEReadingDESE}
 */
proto.evsemodule.EVSEReadingDESE.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.LogicalNode;
      reader.readMessage(value,commonmodule_commonmodule_pb.LogicalNode.deserializeBinaryFromReader);
      msg.setLogicalnode(value);
      break;
    case 2:
      var value = new proto.evsemodule.ReadingDEAO;
      reader.readMessage(value,proto.evsemodule.ReadingDEAO.deserializeBinaryFromReader);
      msg.setReadingdeao(value);
      break;
    case 3:
      var value = new proto.evsemodule.ReadingDEDO;
      reader.readMessage(value,proto.evsemodule.ReadingDEDO.deserializeBinaryFromReader);
      msg.setReadingdedo(value);
      break;
    case 4:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setChav(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setChaa(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setChaw(value);
      break;
    case 7:
      var value = new commonmodule_commonmodule_pb.MV;
      reader.readMessage(value,commonmodule_commonmodule_pb.MV.deserializeBinaryFromReader);
      msg.setChawh(value);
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
proto.evsemodule.EVSEReadingDESE.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEReadingDESE.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEReadingDESE} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReadingDESE.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getLogicalnode();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.LogicalNode.serializeBinaryToWriter
    );
  }
  f = message.getReadingdeao();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.ReadingDEAO.serializeBinaryToWriter
    );
  }
  f = message.getReadingdedo();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.ReadingDEDO.serializeBinaryToWriter
    );
  }
  f = message.getChav();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
  f = message.getChaa();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
  f = message.getChaw();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
  f = message.getChawh();
  if (f != null) {
    writer.writeMessage(
      7,
      f,
      commonmodule_commonmodule_pb.MV.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.LogicalNode logicalNode = 1;
 * @return {?proto.commonmodule.LogicalNode}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getLogicalnode = function() {
  return /** @type{?proto.commonmodule.LogicalNode} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.LogicalNode, 1));
};


/**
 * @param {?proto.commonmodule.LogicalNode|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setLogicalnode = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearLogicalnode = function() {
  return this.setLogicalnode(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasLogicalnode = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional ReadingDEAO readingDEAO = 2;
 * @return {?proto.evsemodule.ReadingDEAO}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getReadingdeao = function() {
  return /** @type{?proto.evsemodule.ReadingDEAO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ReadingDEAO, 2));
};


/**
 * @param {?proto.evsemodule.ReadingDEAO|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setReadingdeao = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearReadingdeao = function() {
  return this.setReadingdeao(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasReadingdeao = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional ReadingDEDO readingDEDO = 3;
 * @return {?proto.evsemodule.ReadingDEDO}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getReadingdedo = function() {
  return /** @type{?proto.evsemodule.ReadingDEDO} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.ReadingDEDO, 3));
};


/**
 * @param {?proto.evsemodule.ReadingDEDO|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setReadingdedo = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearReadingdedo = function() {
  return this.setReadingdedo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasReadingdedo = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional commonmodule.MV ChaV = 4;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getChav = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 4));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setChav = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearChav = function() {
  return this.setChav(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasChav = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional commonmodule.MV ChaA = 5;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getChaa = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 5));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setChaa = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearChaa = function() {
  return this.setChaa(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasChaa = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.MV ChaW = 6;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getChaw = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 6));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setChaw = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearChaw = function() {
  return this.setChaw(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasChaw = function() {
  return jspb.Message.getField(this, 6) != null;
};


/**
 * optional commonmodule.MV ChaWh = 7;
 * @return {?proto.commonmodule.MV}
 */
proto.evsemodule.EVSEReadingDESE.prototype.getChawh = function() {
  return /** @type{?proto.commonmodule.MV} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.MV, 7));
};


/**
 * @param {?proto.commonmodule.MV|undefined} value
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
*/
proto.evsemodule.EVSEReadingDESE.prototype.setChawh = function(value) {
  return jspb.Message.setWrapperField(this, 7, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingDESE} returns this
 */
proto.evsemodule.EVSEReadingDESE.prototype.clearChawh = function() {
  return this.setChawh(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingDESE.prototype.hasChawh = function() {
  return jspb.Message.getField(this, 7) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSEReading.repeatedFields_ = [4];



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
proto.evsemodule.EVSEReading.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEReading.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEReading} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReading.toObject = function(includeInstance, msg) {
  var f, obj = {
conductingequipmentterminalreading: (f = msg.getConductingequipmentterminalreading()) && commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading.toObject(includeInstance, f),
readingmmxu: (f = msg.getReadingmmxu()) && commonmodule_commonmodule_pb.ReadingMMXU.toObject(includeInstance, f),
readingmmtr: (f = msg.getReadingmmtr()) && commonmodule_commonmodule_pb.ReadingMMTR.toObject(includeInstance, f),
evsereadingdeseList: jspb.Message.toObjectList(msg.getEvsereadingdeseList(),
    proto.evsemodule.EVSEReadingDESE.toObject, includeInstance),
phasemmtn: (f = msg.getPhasemmtn()) && commonmodule_commonmodule_pb.PhaseMMTN.toObject(includeInstance, f),
readingmmdc: (f = msg.getReadingmmdc()) && commonmodule_commonmodule_pb.ReadingMMDC.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEReading}
 */
proto.evsemodule.EVSEReading.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEReading;
  return proto.evsemodule.EVSEReading.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEReading} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEReading}
 */
proto.evsemodule.EVSEReading.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading;
      reader.readMessage(value,commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading.deserializeBinaryFromReader);
      msg.setConductingequipmentterminalreading(value);
      break;
    case 2:
      var value = new commonmodule_commonmodule_pb.ReadingMMXU;
      reader.readMessage(value,commonmodule_commonmodule_pb.ReadingMMXU.deserializeBinaryFromReader);
      msg.setReadingmmxu(value);
      break;
    case 3:
      var value = new commonmodule_commonmodule_pb.ReadingMMTR;
      reader.readMessage(value,commonmodule_commonmodule_pb.ReadingMMTR.deserializeBinaryFromReader);
      msg.setReadingmmtr(value);
      break;
    case 4:
      var value = new proto.evsemodule.EVSEReadingDESE;
      reader.readMessage(value,proto.evsemodule.EVSEReadingDESE.deserializeBinaryFromReader);
      msg.addEvsereadingdese(value);
      break;
    case 5:
      var value = new commonmodule_commonmodule_pb.PhaseMMTN;
      reader.readMessage(value,commonmodule_commonmodule_pb.PhaseMMTN.deserializeBinaryFromReader);
      msg.setPhasemmtn(value);
      break;
    case 6:
      var value = new commonmodule_commonmodule_pb.ReadingMMDC;
      reader.readMessage(value,commonmodule_commonmodule_pb.ReadingMMDC.deserializeBinaryFromReader);
      msg.setReadingmmdc(value);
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
proto.evsemodule.EVSEReading.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEReading.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEReading} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReading.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getConductingequipmentterminalreading();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading.serializeBinaryToWriter
    );
  }
  f = message.getReadingmmxu();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      commonmodule_commonmodule_pb.ReadingMMXU.serializeBinaryToWriter
    );
  }
  f = message.getReadingmmtr();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      commonmodule_commonmodule_pb.ReadingMMTR.serializeBinaryToWriter
    );
  }
  f = message.getEvsereadingdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      4,
      f,
      proto.evsemodule.EVSEReadingDESE.serializeBinaryToWriter
    );
  }
  f = message.getPhasemmtn();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      commonmodule_commonmodule_pb.PhaseMMTN.serializeBinaryToWriter
    );
  }
  f = message.getReadingmmdc();
  if (f != null) {
    writer.writeMessage(
      6,
      f,
      commonmodule_commonmodule_pb.ReadingMMDC.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ConductingEquipmentTerminalReading conductingEquipmentTerminalReading = 1;
 * @return {?proto.commonmodule.ConductingEquipmentTerminalReading}
 */
proto.evsemodule.EVSEReading.prototype.getConductingequipmentterminalreading = function() {
  return /** @type{?proto.commonmodule.ConductingEquipmentTerminalReading} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading, 1));
};


/**
 * @param {?proto.commonmodule.ConductingEquipmentTerminalReading|undefined} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setConductingequipmentterminalreading = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearConductingequipmentterminalreading = function() {
  return this.setConductingequipmentterminalreading(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReading.prototype.hasConductingequipmentterminalreading = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional commonmodule.ReadingMMXU readingMMXU = 2;
 * @return {?proto.commonmodule.ReadingMMXU}
 */
proto.evsemodule.EVSEReading.prototype.getReadingmmxu = function() {
  return /** @type{?proto.commonmodule.ReadingMMXU} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ReadingMMXU, 2));
};


/**
 * @param {?proto.commonmodule.ReadingMMXU|undefined} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setReadingmmxu = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearReadingmmxu = function() {
  return this.setReadingmmxu(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReading.prototype.hasReadingmmxu = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional commonmodule.ReadingMMTR readingMMTR = 3;
 * @return {?proto.commonmodule.ReadingMMTR}
 */
proto.evsemodule.EVSEReading.prototype.getReadingmmtr = function() {
  return /** @type{?proto.commonmodule.ReadingMMTR} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ReadingMMTR, 3));
};


/**
 * @param {?proto.commonmodule.ReadingMMTR|undefined} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setReadingmmtr = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearReadingmmtr = function() {
  return this.setReadingmmtr(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReading.prototype.hasReadingmmtr = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * repeated EVSEReadingDESE evseReadingDESE = 4;
 * @return {!Array<!proto.evsemodule.EVSEReadingDESE>}
 */
proto.evsemodule.EVSEReading.prototype.getEvsereadingdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.EVSEReadingDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.EVSEReadingDESE, 4));
};


/**
 * @param {!Array<!proto.evsemodule.EVSEReadingDESE>} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setEvsereadingdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 4, value);
};


/**
 * @param {!proto.evsemodule.EVSEReadingDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.EVSEReadingDESE}
 */
proto.evsemodule.EVSEReading.prototype.addEvsereadingdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 4, opt_value, proto.evsemodule.EVSEReadingDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearEvsereadingdeseList = function() {
  return this.setEvsereadingdeseList([]);
};


/**
 * optional commonmodule.PhaseMMTN phaseMMTN = 5;
 * @return {?proto.commonmodule.PhaseMMTN}
 */
proto.evsemodule.EVSEReading.prototype.getPhasemmtn = function() {
  return /** @type{?proto.commonmodule.PhaseMMTN} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.PhaseMMTN, 5));
};


/**
 * @param {?proto.commonmodule.PhaseMMTN|undefined} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setPhasemmtn = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearPhasemmtn = function() {
  return this.setPhasemmtn(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReading.prototype.hasPhasemmtn = function() {
  return jspb.Message.getField(this, 5) != null;
};


/**
 * optional commonmodule.ReadingMMDC readingMMDC = 6;
 * @return {?proto.commonmodule.ReadingMMDC}
 */
proto.evsemodule.EVSEReading.prototype.getReadingmmdc = function() {
  return /** @type{?proto.commonmodule.ReadingMMDC} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ReadingMMDC, 6));
};


/**
 * @param {?proto.commonmodule.ReadingMMDC|undefined} value
 * @return {!proto.evsemodule.EVSEReading} returns this
*/
proto.evsemodule.EVSEReading.prototype.setReadingmmdc = function(value) {
  return jspb.Message.setWrapperField(this, 6, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReading} returns this
 */
proto.evsemodule.EVSEReading.prototype.clearReadingmmdc = function() {
  return this.setReadingmmdc(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReading.prototype.hasReadingmmdc = function() {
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
proto.evsemodule.EVSEReadingProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEReadingProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEReadingProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReadingProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
readingmessageinfo: (f = msg.getReadingmessageinfo()) && commonmodule_commonmodule_pb.ReadingMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsereading: (f = msg.getEvsereading()) && proto.evsemodule.EVSEReading.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEReadingProfile}
 */
proto.evsemodule.EVSEReadingProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEReadingProfile;
  return proto.evsemodule.EVSEReadingProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEReadingProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEReadingProfile}
 */
proto.evsemodule.EVSEReadingProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.ReadingMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.ReadingMessageInfo.deserializeBinaryFromReader);
      msg.setReadingmessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEReading;
      reader.readMessage(value,proto.evsemodule.EVSEReading.deserializeBinaryFromReader);
      msg.setEvsereading(value);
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
proto.evsemodule.EVSEReadingProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEReadingProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEReadingProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEReadingProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getReadingmessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.ReadingMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsereading();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEReading.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.ReadingMessageInfo readingMessageInfo = 1;
 * @return {?proto.commonmodule.ReadingMessageInfo}
 */
proto.evsemodule.EVSEReadingProfile.prototype.getReadingmessageinfo = function() {
  return /** @type{?proto.commonmodule.ReadingMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.ReadingMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.ReadingMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
*/
proto.evsemodule.EVSEReadingProfile.prototype.setReadingmessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
 */
proto.evsemodule.EVSEReadingProfile.prototype.clearReadingmessageinfo = function() {
  return this.setReadingmessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingProfile.prototype.hasReadingmessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSEReadingProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
*/
proto.evsemodule.EVSEReadingProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
 */
proto.evsemodule.EVSEReadingProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSEReading evseReading = 3;
 * @return {?proto.evsemodule.EVSEReading}
 */
proto.evsemodule.EVSEReadingProfile.prototype.getEvsereading = function() {
  return /** @type{?proto.evsemodule.EVSEReading} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEReading, 3));
};


/**
 * @param {?proto.evsemodule.EVSEReading|undefined} value
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
*/
proto.evsemodule.EVSEReadingProfile.prototype.setEvsereading = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEReadingProfile} returns this
 */
proto.evsemodule.EVSEReadingProfile.prototype.clearEvsereading = function() {
  return this.setEvsereading(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEReadingProfile.prototype.hasEvsereading = function() {
  return jspb.Message.getField(this, 3) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.evsemodule.EVSEStatus.repeatedFields_ = [2];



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
proto.evsemodule.EVSEStatus.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEStatus.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEStatus} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEStatus.toObject = function(includeInstance, msg) {
  var f, obj = {
statusvalue: (f = msg.getStatusvalue()) && commonmodule_commonmodule_pb.StatusValue.toObject(includeInstance, f),
eventandstatusdeseList: jspb.Message.toObjectList(msg.getEventandstatusdeseList(),
    proto.evsemodule.EventAndStatusDESE.toObject, includeInstance)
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
 * @return {!proto.evsemodule.EVSEStatus}
 */
proto.evsemodule.EVSEStatus.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEStatus;
  return proto.evsemodule.EVSEStatus.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEStatus} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEStatus}
 */
proto.evsemodule.EVSEStatus.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.StatusValue;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusValue.deserializeBinaryFromReader);
      msg.setStatusvalue(value);
      break;
    case 2:
      var value = new proto.evsemodule.EventAndStatusDESE;
      reader.readMessage(value,proto.evsemodule.EventAndStatusDESE.deserializeBinaryFromReader);
      msg.addEventandstatusdese(value);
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
proto.evsemodule.EVSEStatus.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEStatus.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEStatus} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEStatus.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getStatusvalue();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.StatusValue.serializeBinaryToWriter
    );
  }
  f = message.getEventandstatusdeseList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      proto.evsemodule.EventAndStatusDESE.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.StatusValue statusValue = 1;
 * @return {?proto.commonmodule.StatusValue}
 */
proto.evsemodule.EVSEStatus.prototype.getStatusvalue = function() {
  return /** @type{?proto.commonmodule.StatusValue} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusValue, 1));
};


/**
 * @param {?proto.commonmodule.StatusValue|undefined} value
 * @return {!proto.evsemodule.EVSEStatus} returns this
*/
proto.evsemodule.EVSEStatus.prototype.setStatusvalue = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEStatus} returns this
 */
proto.evsemodule.EVSEStatus.prototype.clearStatusvalue = function() {
  return this.setStatusvalue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEStatus.prototype.hasStatusvalue = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * repeated EventAndStatusDESE eventAndStatusDESE = 2;
 * @return {!Array<!proto.evsemodule.EventAndStatusDESE>}
 */
proto.evsemodule.EVSEStatus.prototype.getEventandstatusdeseList = function() {
  return /** @type{!Array<!proto.evsemodule.EventAndStatusDESE>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.evsemodule.EventAndStatusDESE, 2));
};


/**
 * @param {!Array<!proto.evsemodule.EventAndStatusDESE>} value
 * @return {!proto.evsemodule.EVSEStatus} returns this
*/
proto.evsemodule.EVSEStatus.prototype.setEventandstatusdeseList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.evsemodule.EventAndStatusDESE=} opt_value
 * @param {number=} opt_index
 * @return {!proto.evsemodule.EventAndStatusDESE}
 */
proto.evsemodule.EVSEStatus.prototype.addEventandstatusdese = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.evsemodule.EventAndStatusDESE, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.evsemodule.EVSEStatus} returns this
 */
proto.evsemodule.EVSEStatus.prototype.clearEventandstatusdeseList = function() {
  return this.setEventandstatusdeseList([]);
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
proto.evsemodule.EVSEStatusProfile.prototype.toObject = function(opt_includeInstance) {
  return proto.evsemodule.EVSEStatusProfile.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.evsemodule.EVSEStatusProfile} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEStatusProfile.toObject = function(includeInstance, msg) {
  var f, obj = {
statusmessageinfo: (f = msg.getStatusmessageinfo()) && commonmodule_commonmodule_pb.StatusMessageInfo.toObject(includeInstance, f),
evse: (f = msg.getEvse()) && proto.evsemodule.EVSE.toObject(includeInstance, f),
evsestatus: (f = msg.getEvsestatus()) && proto.evsemodule.EVSEStatus.toObject(includeInstance, f)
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
 * @return {!proto.evsemodule.EVSEStatusProfile}
 */
proto.evsemodule.EVSEStatusProfile.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.evsemodule.EVSEStatusProfile;
  return proto.evsemodule.EVSEStatusProfile.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.evsemodule.EVSEStatusProfile} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.evsemodule.EVSEStatusProfile}
 */
proto.evsemodule.EVSEStatusProfile.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new commonmodule_commonmodule_pb.StatusMessageInfo;
      reader.readMessage(value,commonmodule_commonmodule_pb.StatusMessageInfo.deserializeBinaryFromReader);
      msg.setStatusmessageinfo(value);
      break;
    case 2:
      var value = new proto.evsemodule.EVSE;
      reader.readMessage(value,proto.evsemodule.EVSE.deserializeBinaryFromReader);
      msg.setEvse(value);
      break;
    case 3:
      var value = new proto.evsemodule.EVSEStatus;
      reader.readMessage(value,proto.evsemodule.EVSEStatus.deserializeBinaryFromReader);
      msg.setEvsestatus(value);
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
proto.evsemodule.EVSEStatusProfile.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.evsemodule.EVSEStatusProfile.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.evsemodule.EVSEStatusProfile} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.evsemodule.EVSEStatusProfile.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getStatusmessageinfo();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      commonmodule_commonmodule_pb.StatusMessageInfo.serializeBinaryToWriter
    );
  }
  f = message.getEvse();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.evsemodule.EVSE.serializeBinaryToWriter
    );
  }
  f = message.getEvsestatus();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      proto.evsemodule.EVSEStatus.serializeBinaryToWriter
    );
  }
};


/**
 * optional commonmodule.StatusMessageInfo statusMessageInfo = 1;
 * @return {?proto.commonmodule.StatusMessageInfo}
 */
proto.evsemodule.EVSEStatusProfile.prototype.getStatusmessageinfo = function() {
  return /** @type{?proto.commonmodule.StatusMessageInfo} */ (
    jspb.Message.getWrapperField(this, commonmodule_commonmodule_pb.StatusMessageInfo, 1));
};


/**
 * @param {?proto.commonmodule.StatusMessageInfo|undefined} value
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
*/
proto.evsemodule.EVSEStatusProfile.prototype.setStatusmessageinfo = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
 */
proto.evsemodule.EVSEStatusProfile.prototype.clearStatusmessageinfo = function() {
  return this.setStatusmessageinfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEStatusProfile.prototype.hasStatusmessageinfo = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional EVSE evse = 2;
 * @return {?proto.evsemodule.EVSE}
 */
proto.evsemodule.EVSEStatusProfile.prototype.getEvse = function() {
  return /** @type{?proto.evsemodule.EVSE} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSE, 2));
};


/**
 * @param {?proto.evsemodule.EVSE|undefined} value
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
*/
proto.evsemodule.EVSEStatusProfile.prototype.setEvse = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
 */
proto.evsemodule.EVSEStatusProfile.prototype.clearEvse = function() {
  return this.setEvse(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEStatusProfile.prototype.hasEvse = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional EVSEStatus evseStatus = 3;
 * @return {?proto.evsemodule.EVSEStatus}
 */
proto.evsemodule.EVSEStatusProfile.prototype.getEvsestatus = function() {
  return /** @type{?proto.evsemodule.EVSEStatus} */ (
    jspb.Message.getWrapperField(this, proto.evsemodule.EVSEStatus, 3));
};


/**
 * @param {?proto.evsemodule.EVSEStatus|undefined} value
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
*/
proto.evsemodule.EVSEStatusProfile.prototype.setEvsestatus = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.evsemodule.EVSEStatusProfile} returns this
 */
proto.evsemodule.EVSEStatusProfile.prototype.clearEvsestatus = function() {
  return this.setEvsestatus(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.evsemodule.EVSEStatusProfile.prototype.hasEvsestatus = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * @enum {number}
 */
proto.evsemodule.ChargingStateKind = {
  CHARGINGSTATEKIND_UNDEFINED: 0,
  CHARGINGSTATEKIND_IDLE: 1,
  CHARGINGSTATEKIND_CHARGING: 2,
  CHARGINGSTATEKIND_EVCONNECTED: 3,
  CHARGINGSTATEKIND_SUSPENDEDEV: 4,
  CHARGINGSTATEKIND_SUSPENDEDEVSE: 5
};

/**
 * @enum {number}
 */
proto.evsemodule.EVACConnectionStateKind = {
  EVACCONNECTIONSTATEKIND_UNDEFINED: 0,
  EVACCONNECTIONSTATEKIND_STATEA: 1,
  EVACCONNECTIONSTATEKIND_STATEB: 2,
  EVACCONNECTIONSTATEKIND_STATEC: 3,
  EVACCONNECTIONSTATEKIND_STATED: 4,
  EVACCONNECTIONSTATEKIND_STATEE: 5,
  EVACCONNECTIONSTATEKIND_STATEF: 6
};

/**
 * @enum {number}
 */
proto.evsemodule.EVACPlugStateKind = {
  EVACPLUGSTATEKIND_UNDEFINED: 0,
  EVACPLUGSTATEKIND_DISCONNECTED: 1,
  EVACPLUGSTATEKIND_CONNECTEDANDUNLOCKED: 2,
  EVACPLUGSTATEKIND_CONNECTEDANDLOCKED: 3,
  EVACPLUGSTATEKIND_CONNECTED: 4
};

/**
 * @enum {number}
 */
proto.evsemodule.EVACCableCapabilityKind = {
  EVACCABLECAPABILITYKIND_UNDEFINED: 0,
  EVACCABLECAPABILITYKIND_13A: 1,
  EVACCABLECAPABILITYKIND_20A: 2,
  EVACCABLECAPABILITYKIND_32A: 3,
  EVACCABLECAPABILITYKIND_63TO70A: 4
};

/**
 * @enum {number}
 */
proto.evsemodule.EVConnectionChargingKind = {
  EVCONNECTIONCHARGINGKIND_UNDEFINED: 0,
  EVCONNECTIONCHARGINGKIND_SINGLEPHASE: 1,
  EVCONNECTIONCHARGINGKIND_THREEPHASE: 2,
  EVCONNECTIONCHARGINGKIND_SYSTEMA: 3,
  EVCONNECTIONCHARGINGKIND_SYSTEMB: 4,
  EVCONNECTIONCHARGINGKIND_SYSTEMC: 5
};

/**
 * @enum {number}
 */
proto.evsemodule.EVDCCableCapabilityKind = {
  EVDCCABLECAPABILITYKIND_UNDEFINED: 0,
  EVDCCABLECAPABILITYKIND_13A: 1,
  EVDCCABLECAPABILITYKIND_16TO20A: 2,
  EVDCCABLECAPABILITYKIND_30TO32A: 3,
  EVDCCABLECAPABILITYKIND_60TO63A: 4,
  EVDCCABLECAPABILITYKIND_70A: 5,
  EVDCCABLECAPABILITYKIND_80A: 6,
  EVDCCABLECAPABILITYKIND_125A: 7,
  EVDCCABLECAPABILITYKIND_200A: 8,
  EVDCCABLECAPABILITYKIND_250A: 9,
  EVDCCABLECAPABILITYKIND_400A: 10
};

/**
 * @enum {number}
 */
proto.evsemodule.EVDCConnectionStateAKind = {
  EVDCCONNECTIONSTATEAKIND_UNDEFINED: 0,
  EVDCCONNECTIONSTATEAKIND_DC_A: 1,
  EVDCCONNECTIONSTATEAKIND_DC_B1: 2,
  EVDCCONNECTIONSTATEAKIND_DC_B2: 3,
  EVDCCONNECTIONSTATEAKIND_DC_B3: 4,
  EVDCCONNECTIONSTATEAKIND_DC_C: 5,
  EVDCCONNECTIONSTATEAKIND_DC_D: 6,
  EVDCCONNECTIONSTATEAKIND_DC_B_S1: 7,
  EVDCCONNECTIONSTATEAKIND_DC_B_S2: 8,
  EVDCCONNECTIONSTATEAKIND_DC_B_S3: 9,
  EVDCCONNECTIONSTATEAKIND_DC_B_S4: 10,
  EVDCCONNECTIONSTATEAKIND_DC_E: 11,
  EVDCCONNECTIONSTATEAKIND_DC_F: 12
};

/**
 * @enum {number}
 */
proto.evsemodule.EVDCConnectionStateCKind = {
  EVDCCONNECTIONSTATECKIND_UNDEFINED: 0,
  EVDCCONNECTIONSTATECKIND_STATEA: 1,
  EVDCCONNECTIONSTATECKIND_STATEB: 2,
  EVDCCONNECTIONSTATECKIND_STATEC: 3,
  EVDCCONNECTIONSTATECKIND_STATED: 4,
  EVDCCONNECTIONSTATECKIND_STATEE: 5,
  EVDCCONNECTIONSTATECKIND_STATEF: 6
};

/**
 * @enum {number}
 */
proto.evsemodule.EVDCPlugStateKind = {
  EVDCPLUGSTATEKIND_UNDEFINED: 0,
  EVDCPLUGSTATEKIND_DISCONNECTED: 1,
  EVDCPLUGSTATEKIND_CONNECTEDANDUNLOCKED: 2,
  EVDCPLUGSTATEKIND_CONNECTEDANDLOCKED: 3,
  EVDCPLUGSTATEKIND_CONNECTED: 4
};

goog.object.extend(exports, proto.evsemodule);
