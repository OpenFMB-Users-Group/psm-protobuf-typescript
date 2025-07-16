import * as jspb from 'google-protobuf'

import * as uml_pb from '../uml_pb'; // proto import: "uml.proto"
import * as google_protobuf_wrappers_pb from 'google-protobuf/google/protobuf/wrappers_pb'; // proto import: "google/protobuf/wrappers.proto"
import * as commonmodule_commonmodule_pb from '../commonmodule/commonmodule_pb'; // proto import: "commonmodule/commonmodule.proto"


export class CapabilityConfigurationDEAO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): CapabilityConfigurationDEAO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): CapabilityConfigurationDEAO;

  getChaartg(): commonmodule_commonmodule_pb.ControlING | undefined;
  setChaartg(value?: commonmodule_commonmodule_pb.ControlING): CapabilityConfigurationDEAO;
  hasChaartg(): boolean;
  clearChaartg(): CapabilityConfigurationDEAO;

  getChaamax(): commonmodule_commonmodule_pb.ControlING | undefined;
  setChaamax(value?: commonmodule_commonmodule_pb.ControlING): CapabilityConfigurationDEAO;
  hasChaamax(): boolean;
  clearChaamax(): CapabilityConfigurationDEAO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityConfigurationDEAO.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityConfigurationDEAO): CapabilityConfigurationDEAO.AsObject;
  static serializeBinaryToWriter(message: CapabilityConfigurationDEAO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityConfigurationDEAO;
  static deserializeBinaryFromReader(message: CapabilityConfigurationDEAO, reader: jspb.BinaryReader): CapabilityConfigurationDEAO;
}

export namespace CapabilityConfigurationDEAO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    chaartg?: commonmodule_commonmodule_pb.ControlING.AsObject,
    chaamax?: commonmodule_commonmodule_pb.ControlING.AsObject,
  }
}

export class CapabilityConfigurationDEDO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): CapabilityConfigurationDEDO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): CapabilityConfigurationDEDO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityConfigurationDEDO.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityConfigurationDEDO): CapabilityConfigurationDEDO.AsObject;
  static serializeBinaryToWriter(message: CapabilityConfigurationDEDO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityConfigurationDEDO;
  static deserializeBinaryFromReader(message: CapabilityConfigurationDEDO, reader: jspb.BinaryReader): CapabilityConfigurationDEDO;
}

export namespace CapabilityConfigurationDEDO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
  }
}

export class CapabilityConfigurationDESE extends jspb.Message {
  getSourcecapabilityconfiguration(): commonmodule_commonmodule_pb.SourceCapabilityConfiguration | undefined;
  setSourcecapabilityconfiguration(value?: commonmodule_commonmodule_pb.SourceCapabilityConfiguration): CapabilityConfigurationDESE;
  hasSourcecapabilityconfiguration(): boolean;
  clearSourcecapabilityconfiguration(): CapabilityConfigurationDESE;

  getCapabilityconfigurationdea0(): CapabilityConfigurationDEAO | undefined;
  setCapabilityconfigurationdea0(value?: CapabilityConfigurationDEAO): CapabilityConfigurationDESE;
  hasCapabilityconfigurationdea0(): boolean;
  clearCapabilityconfigurationdea0(): CapabilityConfigurationDESE;

  getCapabilityconfigurationdedo(): CapabilityConfigurationDEDO | undefined;
  setCapabilityconfigurationdedo(value?: CapabilityConfigurationDEDO): CapabilityConfigurationDESE;
  hasCapabilityconfigurationdedo(): boolean;
  clearCapabilityconfigurationdedo(): CapabilityConfigurationDESE;

  getChapwrrtg(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrrtg(value?: commonmodule_commonmodule_pb.ASG): CapabilityConfigurationDESE;
  hasChapwrrtg(): boolean;
  clearChapwrrtg(): CapabilityConfigurationDESE;

  getChapwrtgt(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrtgt(value?: commonmodule_commonmodule_pb.ASG): CapabilityConfigurationDESE;
  hasChapwrtgt(): boolean;
  clearChapwrtgt(): CapabilityConfigurationDESE;

  getChapwrlim(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrlim(value?: commonmodule_commonmodule_pb.ASG): CapabilityConfigurationDESE;
  hasChapwrlim(): boolean;
  clearChapwrlim(): CapabilityConfigurationDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityConfigurationDESE.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityConfigurationDESE): CapabilityConfigurationDESE.AsObject;
  static serializeBinaryToWriter(message: CapabilityConfigurationDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityConfigurationDESE;
  static deserializeBinaryFromReader(message: CapabilityConfigurationDESE, reader: jspb.BinaryReader): CapabilityConfigurationDESE;
}

export namespace CapabilityConfigurationDESE {
  export type AsObject = {
    sourcecapabilityconfiguration?: commonmodule_commonmodule_pb.SourceCapabilityConfiguration.AsObject,
    capabilityconfigurationdea0?: CapabilityConfigurationDEAO.AsObject,
    capabilityconfigurationdedo?: CapabilityConfigurationDEDO.AsObject,
    chapwrrtg?: commonmodule_commonmodule_pb.ASG.AsObject,
    chapwrtgt?: commonmodule_commonmodule_pb.ASG.AsObject,
    chapwrlim?: commonmodule_commonmodule_pb.ASG.AsObject,
  }
}

export class EVSECapabilityOverride extends jspb.Message {
  getNameplatevalue(): commonmodule_commonmodule_pb.NameplateValue | undefined;
  setNameplatevalue(value?: commonmodule_commonmodule_pb.NameplateValue): EVSECapabilityOverride;
  hasNameplatevalue(): boolean;
  clearNameplatevalue(): EVSECapabilityOverride;

  getCapabilityconfigurationdeseList(): Array<CapabilityConfigurationDESE>;
  setCapabilityconfigurationdeseList(value: Array<CapabilityConfigurationDESE>): EVSECapabilityOverride;
  clearCapabilityconfigurationdeseList(): EVSECapabilityOverride;
  addCapabilityconfigurationdese(value?: CapabilityConfigurationDESE, index?: number): CapabilityConfigurationDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECapabilityOverride.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECapabilityOverride): EVSECapabilityOverride.AsObject;
  static serializeBinaryToWriter(message: EVSECapabilityOverride, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECapabilityOverride;
  static deserializeBinaryFromReader(message: EVSECapabilityOverride, reader: jspb.BinaryReader): EVSECapabilityOverride;
}

export namespace EVSECapabilityOverride {
  export type AsObject = {
    nameplatevalue?: commonmodule_commonmodule_pb.NameplateValue.AsObject,
    capabilityconfigurationdeseList: Array<CapabilityConfigurationDESE.AsObject>,
  }
}

export class EVSE extends jspb.Message {
  getConductingequipment(): commonmodule_commonmodule_pb.ConductingEquipment | undefined;
  setConductingequipment(value?: commonmodule_commonmodule_pb.ConductingEquipment): EVSE;
  hasConductingequipment(): boolean;
  clearConductingequipment(): EVSE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSE.AsObject;
  static toObject(includeInstance: boolean, msg: EVSE): EVSE.AsObject;
  static serializeBinaryToWriter(message: EVSE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSE;
  static deserializeBinaryFromReader(message: EVSE, reader: jspb.BinaryReader): EVSE;
}

export namespace EVSE {
  export type AsObject = {
    conductingequipment?: commonmodule_commonmodule_pb.ConductingEquipment.AsObject,
  }
}

export class EVSECapabilityOverrideProfile extends jspb.Message {
  getCapabilitymessageinfo(): commonmodule_commonmodule_pb.CapabilityMessageInfo | undefined;
  setCapabilitymessageinfo(value?: commonmodule_commonmodule_pb.CapabilityMessageInfo): EVSECapabilityOverrideProfile;
  hasCapabilitymessageinfo(): boolean;
  clearCapabilitymessageinfo(): EVSECapabilityOverrideProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSECapabilityOverrideProfile;
  hasEvse(): boolean;
  clearEvse(): EVSECapabilityOverrideProfile;

  getEvsecapabilityoverride(): EVSECapabilityOverride | undefined;
  setEvsecapabilityoverride(value?: EVSECapabilityOverride): EVSECapabilityOverrideProfile;
  hasEvsecapabilityoverride(): boolean;
  clearEvsecapabilityoverride(): EVSECapabilityOverrideProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECapabilityOverrideProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECapabilityOverrideProfile): EVSECapabilityOverrideProfile.AsObject;
  static serializeBinaryToWriter(message: EVSECapabilityOverrideProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECapabilityOverrideProfile;
  static deserializeBinaryFromReader(message: EVSECapabilityOverrideProfile, reader: jspb.BinaryReader): EVSECapabilityOverrideProfile;
}

export namespace EVSECapabilityOverrideProfile {
  export type AsObject = {
    capabilitymessageinfo?: commonmodule_commonmodule_pb.CapabilityMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsecapabilityoverride?: EVSECapabilityOverride.AsObject,
  }
}

export class CapabilityRatingsZCAB extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): CapabilityRatingsZCAB;
  hasLogicalnode(): boolean;
  clearLogicalnode(): CapabilityRatingsZCAB;

  getArtg(): commonmodule_commonmodule_pb.ASG | undefined;
  setArtg(value?: commonmodule_commonmodule_pb.ASG): CapabilityRatingsZCAB;
  hasArtg(): boolean;
  clearArtg(): CapabilityRatingsZCAB;

  getOvlmaxpct(): commonmodule_commonmodule_pb.ASG | undefined;
  setOvlmaxpct(value?: commonmodule_commonmodule_pb.ASG): CapabilityRatingsZCAB;
  hasOvlmaxpct(): boolean;
  clearOvlmaxpct(): CapabilityRatingsZCAB;

  getOvlmaxtm(): commonmodule_commonmodule_pb.ControlING | undefined;
  setOvlmaxtm(value?: commonmodule_commonmodule_pb.ControlING): CapabilityRatingsZCAB;
  hasOvlmaxtm(): boolean;
  clearOvlmaxtm(): CapabilityRatingsZCAB;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityRatingsZCAB.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityRatingsZCAB): CapabilityRatingsZCAB.AsObject;
  static serializeBinaryToWriter(message: CapabilityRatingsZCAB, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityRatingsZCAB;
  static deserializeBinaryFromReader(message: CapabilityRatingsZCAB, reader: jspb.BinaryReader): CapabilityRatingsZCAB;
}

export namespace CapabilityRatingsZCAB {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    artg?: commonmodule_commonmodule_pb.ASG.AsObject,
    ovlmaxpct?: commonmodule_commonmodule_pb.ASG.AsObject,
    ovlmaxtm?: commonmodule_commonmodule_pb.ControlING.AsObject,
  }
}

export class CapabilityRatingsDEAO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): CapabilityRatingsDEAO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): CapabilityRatingsDEAO;

  getChaartg(): commonmodule_commonmodule_pb.ControlING | undefined;
  setChaartg(value?: commonmodule_commonmodule_pb.ControlING): CapabilityRatingsDEAO;
  hasChaartg(): boolean;
  clearChaartg(): CapabilityRatingsDEAO;

  getChaamax(): commonmodule_commonmodule_pb.ControlING | undefined;
  setChaamax(value?: commonmodule_commonmodule_pb.ControlING): CapabilityRatingsDEAO;
  hasChaamax(): boolean;
  clearChaamax(): CapabilityRatingsDEAO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityRatingsDEAO.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityRatingsDEAO): CapabilityRatingsDEAO.AsObject;
  static serializeBinaryToWriter(message: CapabilityRatingsDEAO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityRatingsDEAO;
  static deserializeBinaryFromReader(message: CapabilityRatingsDEAO, reader: jspb.BinaryReader): CapabilityRatingsDEAO;
}

export namespace CapabilityRatingsDEAO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    chaartg?: commonmodule_commonmodule_pb.ControlING.AsObject,
    chaamax?: commonmodule_commonmodule_pb.ControlING.AsObject,
  }
}

export class CapabilityRatingsDEDO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): CapabilityRatingsDEDO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): CapabilityRatingsDEDO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityRatingsDEDO.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityRatingsDEDO): CapabilityRatingsDEDO.AsObject;
  static serializeBinaryToWriter(message: CapabilityRatingsDEDO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityRatingsDEDO;
  static deserializeBinaryFromReader(message: CapabilityRatingsDEDO, reader: jspb.BinaryReader): CapabilityRatingsDEDO;
}

export namespace CapabilityRatingsDEDO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
  }
}

export class CapabilityRatingsDESE extends jspb.Message {
  getSourcecapabilityratings(): commonmodule_commonmodule_pb.SourceCapabilityRatings | undefined;
  setSourcecapabilityratings(value?: commonmodule_commonmodule_pb.SourceCapabilityRatings): CapabilityRatingsDESE;
  hasSourcecapabilityratings(): boolean;
  clearSourcecapabilityratings(): CapabilityRatingsDESE;

  getCapabilityratingsdeaoList(): Array<CapabilityRatingsDEAO>;
  setCapabilityratingsdeaoList(value: Array<CapabilityRatingsDEAO>): CapabilityRatingsDESE;
  clearCapabilityratingsdeaoList(): CapabilityRatingsDESE;
  addCapabilityratingsdeao(value?: CapabilityRatingsDEAO, index?: number): CapabilityRatingsDEAO;

  getCapabilityratingsdedoList(): Array<CapabilityRatingsDEDO>;
  setCapabilityratingsdedoList(value: Array<CapabilityRatingsDEDO>): CapabilityRatingsDESE;
  clearCapabilityratingsdedoList(): CapabilityRatingsDESE;
  addCapabilityratingsdedo(value?: CapabilityRatingsDEDO, index?: number): CapabilityRatingsDEDO;

  getChapwrrtg(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrrtg(value?: commonmodule_commonmodule_pb.ASG): CapabilityRatingsDESE;
  hasChapwrrtg(): boolean;
  clearChapwrrtg(): CapabilityRatingsDESE;

  getChapwrtgt(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrtgt(value?: commonmodule_commonmodule_pb.ASG): CapabilityRatingsDESE;
  hasChapwrtgt(): boolean;
  clearChapwrtgt(): CapabilityRatingsDESE;

  getChapwrlim(): commonmodule_commonmodule_pb.ASG | undefined;
  setChapwrlim(value?: commonmodule_commonmodule_pb.ASG): CapabilityRatingsDESE;
  hasChapwrlim(): boolean;
  clearChapwrlim(): CapabilityRatingsDESE;

  getConntypdc(): commonmodule_commonmodule_pb.SPG | undefined;
  setConntypdc(value?: commonmodule_commonmodule_pb.SPG): CapabilityRatingsDESE;
  hasConntypdc(): boolean;
  clearConntypdc(): CapabilityRatingsDESE;

  getConntypphs1(): commonmodule_commonmodule_pb.SPG | undefined;
  setConntypphs1(value?: commonmodule_commonmodule_pb.SPG): CapabilityRatingsDESE;
  hasConntypphs1(): boolean;
  clearConntypphs1(): CapabilityRatingsDESE;

  getConntypphs2(): commonmodule_commonmodule_pb.SPG | undefined;
  setConntypphs2(value?: commonmodule_commonmodule_pb.SPG): CapabilityRatingsDESE;
  hasConntypphs2(): boolean;
  clearConntypphs2(): CapabilityRatingsDESE;

  getConntypphs3(): commonmodule_commonmodule_pb.SPG | undefined;
  setConntypphs3(value?: commonmodule_commonmodule_pb.SPG): CapabilityRatingsDESE;
  hasConntypphs3(): boolean;
  clearConntypphs3(): CapabilityRatingsDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CapabilityRatingsDESE.AsObject;
  static toObject(includeInstance: boolean, msg: CapabilityRatingsDESE): CapabilityRatingsDESE.AsObject;
  static serializeBinaryToWriter(message: CapabilityRatingsDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CapabilityRatingsDESE;
  static deserializeBinaryFromReader(message: CapabilityRatingsDESE, reader: jspb.BinaryReader): CapabilityRatingsDESE;
}

export namespace CapabilityRatingsDESE {
  export type AsObject = {
    sourcecapabilityratings?: commonmodule_commonmodule_pb.SourceCapabilityRatings.AsObject,
    capabilityratingsdeaoList: Array<CapabilityRatingsDEAO.AsObject>,
    capabilityratingsdedoList: Array<CapabilityRatingsDEDO.AsObject>,
    chapwrrtg?: commonmodule_commonmodule_pb.ASG.AsObject,
    chapwrtgt?: commonmodule_commonmodule_pb.ASG.AsObject,
    chapwrlim?: commonmodule_commonmodule_pb.ASG.AsObject,
    conntypdc?: commonmodule_commonmodule_pb.SPG.AsObject,
    conntypphs1?: commonmodule_commonmodule_pb.SPG.AsObject,
    conntypphs2?: commonmodule_commonmodule_pb.SPG.AsObject,
    conntypphs3?: commonmodule_commonmodule_pb.SPG.AsObject,
  }
}

export class EVSECapability extends jspb.Message {
  getNameplatevalue(): commonmodule_commonmodule_pb.NameplateValue | undefined;
  setNameplatevalue(value?: commonmodule_commonmodule_pb.NameplateValue): EVSECapability;
  hasNameplatevalue(): boolean;
  clearNameplatevalue(): EVSECapability;

  getCapabilityratingsdeseList(): Array<CapabilityRatingsDESE>;
  setCapabilityratingsdeseList(value: Array<CapabilityRatingsDESE>): EVSECapability;
  clearCapabilityratingsdeseList(): EVSECapability;
  addCapabilityratingsdese(value?: CapabilityRatingsDESE, index?: number): CapabilityRatingsDESE;

  getCapabilityconfigurationdeseList(): Array<CapabilityConfigurationDESE>;
  setCapabilityconfigurationdeseList(value: Array<CapabilityConfigurationDESE>): EVSECapability;
  clearCapabilityconfigurationdeseList(): EVSECapability;
  addCapabilityconfigurationdese(value?: CapabilityConfigurationDESE, index?: number): CapabilityConfigurationDESE;

  getCapabilityratingszcab(): CapabilityRatingsZCAB | undefined;
  setCapabilityratingszcab(value?: CapabilityRatingsZCAB): EVSECapability;
  hasCapabilityratingszcab(): boolean;
  clearCapabilityratingszcab(): EVSECapability;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECapability.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECapability): EVSECapability.AsObject;
  static serializeBinaryToWriter(message: EVSECapability, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECapability;
  static deserializeBinaryFromReader(message: EVSECapability, reader: jspb.BinaryReader): EVSECapability;
}

export namespace EVSECapability {
  export type AsObject = {
    nameplatevalue?: commonmodule_commonmodule_pb.NameplateValue.AsObject,
    capabilityratingsdeseList: Array<CapabilityRatingsDESE.AsObject>,
    capabilityconfigurationdeseList: Array<CapabilityConfigurationDESE.AsObject>,
    capabilityratingszcab?: CapabilityRatingsZCAB.AsObject,
  }
}

export class EVSECapabilityProfile extends jspb.Message {
  getCapabilitymessageinfo(): commonmodule_commonmodule_pb.CapabilityMessageInfo | undefined;
  setCapabilitymessageinfo(value?: commonmodule_commonmodule_pb.CapabilityMessageInfo): EVSECapabilityProfile;
  hasCapabilitymessageinfo(): boolean;
  clearCapabilitymessageinfo(): EVSECapabilityProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSECapabilityProfile;
  hasEvse(): boolean;
  clearEvse(): EVSECapabilityProfile;

  getEvsecapability(): EVSECapability | undefined;
  setEvsecapability(value?: EVSECapability): EVSECapabilityProfile;
  hasEvsecapability(): boolean;
  clearEvsecapability(): EVSECapabilityProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECapabilityProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECapabilityProfile): EVSECapabilityProfile.AsObject;
  static serializeBinaryToWriter(message: EVSECapabilityProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECapabilityProfile;
  static deserializeBinaryFromReader(message: EVSECapabilityProfile, reader: jspb.BinaryReader): EVSECapabilityProfile;
}

export namespace EVSECapabilityProfile {
  export type AsObject = {
    capabilitymessageinfo?: commonmodule_commonmodule_pb.CapabilityMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsecapability?: EVSECapability.AsObject,
  }
}

export class EVSEFunction extends jspb.Message {
  getCapacityfirming(): commonmodule_commonmodule_pb.CapacityFirming | undefined;
  setCapacityfirming(value?: commonmodule_commonmodule_pb.CapacityFirming): EVSEFunction;
  hasCapacityfirming(): boolean;
  clearCapacityfirming(): EVSEFunction;

  getFrequencyregulation(): commonmodule_commonmodule_pb.FrequencyRegulation | undefined;
  setFrequencyregulation(value?: commonmodule_commonmodule_pb.FrequencyRegulation): EVSEFunction;
  hasFrequencyregulation(): boolean;
  clearFrequencyregulation(): EVSEFunction;

  getPeakshaving(): commonmodule_commonmodule_pb.PeakShaving | undefined;
  setPeakshaving(value?: commonmodule_commonmodule_pb.PeakShaving): EVSEFunction;
  hasPeakshaving(): boolean;
  clearPeakshaving(): EVSEFunction;

  getSoclimit(): commonmodule_commonmodule_pb.SocLimit | undefined;
  setSoclimit(value?: commonmodule_commonmodule_pb.SocLimit): EVSEFunction;
  hasSoclimit(): boolean;
  clearSoclimit(): EVSEFunction;

  getSocmanagement(): commonmodule_commonmodule_pb.SOCManagement | undefined;
  setSocmanagement(value?: commonmodule_commonmodule_pb.SOCManagement): EVSEFunction;
  hasSocmanagement(): boolean;
  clearSocmanagement(): EVSEFunction;

  getVoltagedroop(): commonmodule_commonmodule_pb.VoltageDroop | undefined;
  setVoltagedroop(value?: commonmodule_commonmodule_pb.VoltageDroop): EVSEFunction;
  hasVoltagedroop(): boolean;
  clearVoltagedroop(): EVSEFunction;

  getVoltagepi(): commonmodule_commonmodule_pb.VoltagePI | undefined;
  setVoltagepi(value?: commonmodule_commonmodule_pb.VoltagePI): EVSEFunction;
  hasVoltagepi(): boolean;
  clearVoltagepi(): EVSEFunction;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEFunction.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEFunction): EVSEFunction.AsObject;
  static serializeBinaryToWriter(message: EVSEFunction, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEFunction;
  static deserializeBinaryFromReader(message: EVSEFunction, reader: jspb.BinaryReader): EVSEFunction;
}

export namespace EVSEFunction {
  export type AsObject = {
    capacityfirming?: commonmodule_commonmodule_pb.CapacityFirming.AsObject,
    frequencyregulation?: commonmodule_commonmodule_pb.FrequencyRegulation.AsObject,
    peakshaving?: commonmodule_commonmodule_pb.PeakShaving.AsObject,
    soclimit?: commonmodule_commonmodule_pb.SocLimit.AsObject,
    socmanagement?: commonmodule_commonmodule_pb.SOCManagement.AsObject,
    voltagedroop?: commonmodule_commonmodule_pb.VoltageDroop.AsObject,
    voltagepi?: commonmodule_commonmodule_pb.VoltagePI.AsObject,
  }
}

export class Optional_ChargingStateKind extends jspb.Message {
  getValue(): ChargingStateKind;
  setValue(value: ChargingStateKind): Optional_ChargingStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_ChargingStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_ChargingStateKind): Optional_ChargingStateKind.AsObject;
  static serializeBinaryToWriter(message: Optional_ChargingStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_ChargingStateKind;
  static deserializeBinaryFromReader(message: Optional_ChargingStateKind, reader: jspb.BinaryReader): Optional_ChargingStateKind;
}

export namespace Optional_ChargingStateKind {
  export type AsObject = {
    value: ChargingStateKind,
  }
}

export class EVSEPoint extends jspb.Message {
  getFunction(): EVSEFunction | undefined;
  setFunction(value?: EVSEFunction): EVSEPoint;
  hasFunction(): boolean;
  clearFunction(): EVSEPoint;

  getMode(): commonmodule_commonmodule_pb.ENG_GridConnectModeKind | undefined;
  setMode(value?: commonmodule_commonmodule_pb.ENG_GridConnectModeKind): EVSEPoint;
  hasMode(): boolean;
  clearMode(): EVSEPoint;

  getRamprates(): commonmodule_commonmodule_pb.RampRate | undefined;
  setRamprates(value?: commonmodule_commonmodule_pb.RampRate): EVSEPoint;
  hasRamprates(): boolean;
  clearRamprates(): EVSEPoint;

  getReset(): commonmodule_commonmodule_pb.ControlSPC | undefined;
  setReset(value?: commonmodule_commonmodule_pb.ControlSPC): EVSEPoint;
  hasReset(): boolean;
  clearReset(): EVSEPoint;

  getState(): Optional_ChargingStateKind | undefined;
  setState(value?: Optional_ChargingStateKind): EVSEPoint;
  hasState(): boolean;
  clearState(): EVSEPoint;

  getEnterserviceoperation(): commonmodule_commonmodule_pb.EnterServiceAPC | undefined;
  setEnterserviceoperation(value?: commonmodule_commonmodule_pb.EnterServiceAPC): EVSEPoint;
  hasEnterserviceoperation(): boolean;
  clearEnterserviceoperation(): EVSEPoint;

  getHzwoperation(): commonmodule_commonmodule_pb.HzWAPC | undefined;
  setHzwoperation(value?: commonmodule_commonmodule_pb.HzWAPC): EVSEPoint;
  hasHzwoperation(): boolean;
  clearHzwoperation(): EVSEPoint;

  getLimitwoperation(): commonmodule_commonmodule_pb.LimitWAPC | undefined;
  setLimitwoperation(value?: commonmodule_commonmodule_pb.LimitWAPC): EVSEPoint;
  hasLimitwoperation(): boolean;
  clearLimitwoperation(): EVSEPoint;

  getPfoperation(): commonmodule_commonmodule_pb.PFSPC | undefined;
  setPfoperation(value?: commonmodule_commonmodule_pb.PFSPC): EVSEPoint;
  hasPfoperation(): boolean;
  clearPfoperation(): EVSEPoint;

  getTmhztripoperation(): commonmodule_commonmodule_pb.TmHzCSG | undefined;
  setTmhztripoperation(value?: commonmodule_commonmodule_pb.TmHzCSG): EVSEPoint;
  hasTmhztripoperation(): boolean;
  clearTmhztripoperation(): EVSEPoint;

  getTmvolttripoperation(): commonmodule_commonmodule_pb.TmVoltCSG | undefined;
  setTmvolttripoperation(value?: commonmodule_commonmodule_pb.TmVoltCSG): EVSEPoint;
  hasTmvolttripoperation(): boolean;
  clearTmvolttripoperation(): EVSEPoint;

  getVaroperation(): commonmodule_commonmodule_pb.VarSPC | undefined;
  setVaroperation(value?: commonmodule_commonmodule_pb.VarSPC): EVSEPoint;
  hasVaroperation(): boolean;
  clearVaroperation(): EVSEPoint;

  getVoltvaroperation(): commonmodule_commonmodule_pb.VoltVarCSG | undefined;
  setVoltvaroperation(value?: commonmodule_commonmodule_pb.VoltVarCSG): EVSEPoint;
  hasVoltvaroperation(): boolean;
  clearVoltvaroperation(): EVSEPoint;

  getVoltwoperation(): commonmodule_commonmodule_pb.VoltWCSG | undefined;
  setVoltwoperation(value?: commonmodule_commonmodule_pb.VoltWCSG): EVSEPoint;
  hasVoltwoperation(): boolean;
  clearVoltwoperation(): EVSEPoint;

  getWvaroperation(): commonmodule_commonmodule_pb.WVarCSG | undefined;
  setWvaroperation(value?: commonmodule_commonmodule_pb.WVarCSG): EVSEPoint;
  hasWvaroperation(): boolean;
  clearWvaroperation(): EVSEPoint;

  getWoperation(): commonmodule_commonmodule_pb.WSPC | undefined;
  setWoperation(value?: commonmodule_commonmodule_pb.WSPC): EVSEPoint;
  hasWoperation(): boolean;
  clearWoperation(): EVSEPoint;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEPoint.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEPoint): EVSEPoint.AsObject;
  static serializeBinaryToWriter(message: EVSEPoint, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEPoint;
  static deserializeBinaryFromReader(message: EVSEPoint, reader: jspb.BinaryReader): EVSEPoint;
}

export namespace EVSEPoint {
  export type AsObject = {
    pb_function?: EVSEFunction.AsObject,
    mode?: commonmodule_commonmodule_pb.ENG_GridConnectModeKind.AsObject,
    ramprates?: commonmodule_commonmodule_pb.RampRate.AsObject,
    reset?: commonmodule_commonmodule_pb.ControlSPC.AsObject,
    state?: Optional_ChargingStateKind.AsObject,
    enterserviceoperation?: commonmodule_commonmodule_pb.EnterServiceAPC.AsObject,
    hzwoperation?: commonmodule_commonmodule_pb.HzWAPC.AsObject,
    limitwoperation?: commonmodule_commonmodule_pb.LimitWAPC.AsObject,
    pfoperation?: commonmodule_commonmodule_pb.PFSPC.AsObject,
    tmhztripoperation?: commonmodule_commonmodule_pb.TmHzCSG.AsObject,
    tmvolttripoperation?: commonmodule_commonmodule_pb.TmVoltCSG.AsObject,
    varoperation?: commonmodule_commonmodule_pb.VarSPC.AsObject,
    voltvaroperation?: commonmodule_commonmodule_pb.VoltVarCSG.AsObject,
    voltwoperation?: commonmodule_commonmodule_pb.VoltWCSG.AsObject,
    wvaroperation?: commonmodule_commonmodule_pb.WVarCSG.AsObject,
    woperation?: commonmodule_commonmodule_pb.WSPC.AsObject,
  }
}

export class EVSECurvePoint extends jspb.Message {
  getControl(): EVSEPoint | undefined;
  setControl(value?: EVSEPoint): EVSECurvePoint;
  hasControl(): boolean;
  clearControl(): EVSECurvePoint;

  getStarttime(): commonmodule_commonmodule_pb.ControlTimestamp | undefined;
  setStarttime(value?: commonmodule_commonmodule_pb.ControlTimestamp): EVSECurvePoint;
  hasStarttime(): boolean;
  clearStarttime(): EVSECurvePoint;

  getDuration(): number;
  setDuration(value: number): EVSECurvePoint;

  getStacklevel(): number;
  setStacklevel(value: number): EVSECurvePoint;

  getId(): number;
  setId(value: number): EVSECurvePoint;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECurvePoint.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECurvePoint): EVSECurvePoint.AsObject;
  static serializeBinaryToWriter(message: EVSECurvePoint, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECurvePoint;
  static deserializeBinaryFromReader(message: EVSECurvePoint, reader: jspb.BinaryReader): EVSECurvePoint;
}

export namespace EVSECurvePoint {
  export type AsObject = {
    control?: EVSEPoint.AsObject,
    starttime?: commonmodule_commonmodule_pb.ControlTimestamp.AsObject,
    duration: number,
    stacklevel: number,
    id: number,
  }
}

export class EVSECSG extends jspb.Message {
  getCrvptsList(): Array<EVSECurvePoint>;
  setCrvptsList(value: Array<EVSECurvePoint>): EVSECSG;
  clearCrvptsList(): EVSECSG;
  addCrvpts(value?: EVSECurvePoint, index?: number): EVSECurvePoint;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSECSG.AsObject;
  static toObject(includeInstance: boolean, msg: EVSECSG): EVSECSG.AsObject;
  static serializeBinaryToWriter(message: EVSECSG, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSECSG;
  static deserializeBinaryFromReader(message: EVSECSG, reader: jspb.BinaryReader): EVSECSG;
}

export namespace EVSECSG {
  export type AsObject = {
    crvptsList: Array<EVSECurvePoint.AsObject>,
  }
}

export class DESEControlScheduleFSCH extends jspb.Message {
  getValdcsg(): EVSECSG | undefined;
  setValdcsg(value?: EVSECSG): DESEControlScheduleFSCH;
  hasValdcsg(): boolean;
  clearValdcsg(): DESEControlScheduleFSCH;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DESEControlScheduleFSCH.AsObject;
  static toObject(includeInstance: boolean, msg: DESEControlScheduleFSCH): DESEControlScheduleFSCH.AsObject;
  static serializeBinaryToWriter(message: DESEControlScheduleFSCH, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DESEControlScheduleFSCH;
  static deserializeBinaryFromReader(message: DESEControlScheduleFSCH, reader: jspb.BinaryReader): DESEControlScheduleFSCH;
}

export namespace DESEControlScheduleFSCH {
  export type AsObject = {
    valdcsg?: EVSECSG.AsObject,
  }
}

export class DEEVControlScheduleFSCH extends jspb.Message {
  getValacsg(): commonmodule_commonmodule_pb.ScheduleCSG | undefined;
  setValacsg(value?: commonmodule_commonmodule_pb.ScheduleCSG): DEEVControlScheduleFSCH;
  hasValacsg(): boolean;
  clearValacsg(): DEEVControlScheduleFSCH;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DEEVControlScheduleFSCH.AsObject;
  static toObject(includeInstance: boolean, msg: DEEVControlScheduleFSCH): DEEVControlScheduleFSCH.AsObject;
  static serializeBinaryToWriter(message: DEEVControlScheduleFSCH, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DEEVControlScheduleFSCH;
  static deserializeBinaryFromReader(message: DEEVControlScheduleFSCH, reader: jspb.BinaryReader): DEEVControlScheduleFSCH;
}

export namespace DEEVControlScheduleFSCH {
  export type AsObject = {
    valacsg?: commonmodule_commonmodule_pb.ScheduleCSG.AsObject,
  }
}

export class ControlDEEV extends jspb.Message {
  getLogicalnodeforcontrol(): commonmodule_commonmodule_pb.LogicalNodeForControl | undefined;
  setLogicalnodeforcontrol(value?: commonmodule_commonmodule_pb.LogicalNodeForControl): ControlDEEV;
  hasLogicalnodeforcontrol(): boolean;
  clearLogicalnodeforcontrol(): ControlDEEV;

  getDeevcontrolschedulefsch(): DEEVControlScheduleFSCH | undefined;
  setDeevcontrolschedulefsch(value?: DEEVControlScheduleFSCH): ControlDEEV;
  hasDeevcontrolschedulefsch(): boolean;
  clearDeevcontrolschedulefsch(): ControlDEEV;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ControlDEEV.AsObject;
  static toObject(includeInstance: boolean, msg: ControlDEEV): ControlDEEV.AsObject;
  static serializeBinaryToWriter(message: ControlDEEV, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ControlDEEV;
  static deserializeBinaryFromReader(message: ControlDEEV, reader: jspb.BinaryReader): ControlDEEV;
}

export namespace ControlDEEV {
  export type AsObject = {
    logicalnodeforcontrol?: commonmodule_commonmodule_pb.LogicalNodeForControl.AsObject,
    deevcontrolschedulefsch?: DEEVControlScheduleFSCH.AsObject,
  }
}

export class ControlDEAO extends jspb.Message {
  getLogicalnodeforcontrol(): commonmodule_commonmodule_pb.LogicalNodeForControl | undefined;
  setLogicalnodeforcontrol(value?: commonmodule_commonmodule_pb.LogicalNodeForControl): ControlDEAO;
  hasLogicalnodeforcontrol(): boolean;
  clearLogicalnodeforcontrol(): ControlDEAO;

  getControldeev(): ControlDEEV | undefined;
  setControldeev(value?: ControlDEEV): ControlDEAO;
  hasControldeev(): boolean;
  clearControldeev(): ControlDEAO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ControlDEAO.AsObject;
  static toObject(includeInstance: boolean, msg: ControlDEAO): ControlDEAO.AsObject;
  static serializeBinaryToWriter(message: ControlDEAO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ControlDEAO;
  static deserializeBinaryFromReader(message: ControlDEAO, reader: jspb.BinaryReader): ControlDEAO;
}

export namespace ControlDEAO {
  export type AsObject = {
    logicalnodeforcontrol?: commonmodule_commonmodule_pb.LogicalNodeForControl.AsObject,
    controldeev?: ControlDEEV.AsObject,
  }
}

export class ControlDEDO extends jspb.Message {
  getLogicalnodeforcontrol(): commonmodule_commonmodule_pb.LogicalNodeForControl | undefined;
  setLogicalnodeforcontrol(value?: commonmodule_commonmodule_pb.LogicalNodeForControl): ControlDEDO;
  hasLogicalnodeforcontrol(): boolean;
  clearLogicalnodeforcontrol(): ControlDEDO;

  getControldeev(): ControlDEEV | undefined;
  setControldeev(value?: ControlDEEV): ControlDEDO;
  hasControldeev(): boolean;
  clearControldeev(): ControlDEDO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ControlDEDO.AsObject;
  static toObject(includeInstance: boolean, msg: ControlDEDO): ControlDEDO.AsObject;
  static serializeBinaryToWriter(message: ControlDEDO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ControlDEDO;
  static deserializeBinaryFromReader(message: ControlDEDO, reader: jspb.BinaryReader): ControlDEDO;
}

export namespace ControlDEDO {
  export type AsObject = {
    logicalnodeforcontrol?: commonmodule_commonmodule_pb.LogicalNodeForControl.AsObject,
    controldeev?: ControlDEEV.AsObject,
  }
}

export class ControlDESE extends jspb.Message {
  getControlfscc(): commonmodule_commonmodule_pb.ControlFSCC | undefined;
  setControlfscc(value?: commonmodule_commonmodule_pb.ControlFSCC): ControlDESE;
  hasControlfscc(): boolean;
  clearControlfscc(): ControlDESE;

  getDesecontrolschedulefsch(): DESEControlScheduleFSCH | undefined;
  setDesecontrolschedulefsch(value?: DESEControlScheduleFSCH): ControlDESE;
  hasDesecontrolschedulefsch(): boolean;
  clearDesecontrolschedulefsch(): ControlDESE;

  getControldeao(): ControlDEAO | undefined;
  setControldeao(value?: ControlDEAO): ControlDESE;
  hasControldeao(): boolean;
  clearControldeao(): ControlDESE;

  getControldeeo(): ControlDEDO | undefined;
  setControldeeo(value?: ControlDEDO): ControlDESE;
  hasControldeeo(): boolean;
  clearControldeeo(): ControlDESE;

  getChaamax(): google_protobuf_wrappers_pb.FloatValue | undefined;
  setChaamax(value?: google_protobuf_wrappers_pb.FloatValue): ControlDESE;
  hasChaamax(): boolean;
  clearChaamax(): ControlDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ControlDESE.AsObject;
  static toObject(includeInstance: boolean, msg: ControlDESE): ControlDESE.AsObject;
  static serializeBinaryToWriter(message: ControlDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ControlDESE;
  static deserializeBinaryFromReader(message: ControlDESE, reader: jspb.BinaryReader): ControlDESE;
}

export namespace ControlDESE {
  export type AsObject = {
    controlfscc?: commonmodule_commonmodule_pb.ControlFSCC.AsObject,
    desecontrolschedulefsch?: DESEControlScheduleFSCH.AsObject,
    controldeao?: ControlDEAO.AsObject,
    controldeeo?: ControlDEDO.AsObject,
    chaamax?: google_protobuf_wrappers_pb.FloatValue.AsObject,
  }
}

export class EVSEControl extends jspb.Message {
  getControlvalue(): commonmodule_commonmodule_pb.ControlValue | undefined;
  setControlvalue(value?: commonmodule_commonmodule_pb.ControlValue): EVSEControl;
  hasControlvalue(): boolean;
  clearControlvalue(): EVSEControl;

  getControldeseList(): Array<ControlDESE>;
  setControldeseList(value: Array<ControlDESE>): EVSEControl;
  clearControldeseList(): EVSEControl;
  addControldese(value?: ControlDESE, index?: number): ControlDESE;

  getCheck(): commonmodule_commonmodule_pb.CheckConditions | undefined;
  setCheck(value?: commonmodule_commonmodule_pb.CheckConditions): EVSEControl;
  hasCheck(): boolean;
  clearCheck(): EVSEControl;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEControl.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEControl): EVSEControl.AsObject;
  static serializeBinaryToWriter(message: EVSEControl, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEControl;
  static deserializeBinaryFromReader(message: EVSEControl, reader: jspb.BinaryReader): EVSEControl;
}

export namespace EVSEControl {
  export type AsObject = {
    controlvalue?: commonmodule_commonmodule_pb.ControlValue.AsObject,
    controldeseList: Array<ControlDESE.AsObject>,
    check?: commonmodule_commonmodule_pb.CheckConditions.AsObject,
  }
}

export class EVSEControlProfile extends jspb.Message {
  getControlmessageinfo(): commonmodule_commonmodule_pb.ControlMessageInfo | undefined;
  setControlmessageinfo(value?: commonmodule_commonmodule_pb.ControlMessageInfo): EVSEControlProfile;
  hasControlmessageinfo(): boolean;
  clearControlmessageinfo(): EVSEControlProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSEControlProfile;
  hasEvse(): boolean;
  clearEvse(): EVSEControlProfile;

  getEvsecontrol(): EVSEControl | undefined;
  setEvsecontrol(value?: EVSEControl): EVSEControlProfile;
  hasEvsecontrol(): boolean;
  clearEvsecontrol(): EVSEControlProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEControlProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEControlProfile): EVSEControlProfile.AsObject;
  static serializeBinaryToWriter(message: EVSEControlProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEControlProfile;
  static deserializeBinaryFromReader(message: EVSEControlProfile, reader: jspb.BinaryReader): EVSEControlProfile;
}

export namespace EVSEControlProfile {
  export type AsObject = {
    controlmessageinfo?: commonmodule_commonmodule_pb.ControlMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsecontrol?: EVSEControl.AsObject,
  }
}

export class DiscreteControlDESE extends jspb.Message {
  getLogicalnodeforcontrol(): commonmodule_commonmodule_pb.LogicalNodeForControl | undefined;
  setLogicalnodeforcontrol(value?: commonmodule_commonmodule_pb.LogicalNodeForControl): DiscreteControlDESE;
  hasLogicalnodeforcontrol(): boolean;
  clearLogicalnodeforcontrol(): DiscreteControlDESE;

  getControl(): EVSEPoint | undefined;
  setControl(value?: EVSEPoint): DiscreteControlDESE;
  hasControl(): boolean;
  clearControl(): DiscreteControlDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DiscreteControlDESE.AsObject;
  static toObject(includeInstance: boolean, msg: DiscreteControlDESE): DiscreteControlDESE.AsObject;
  static serializeBinaryToWriter(message: DiscreteControlDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DiscreteControlDESE;
  static deserializeBinaryFromReader(message: DiscreteControlDESE, reader: jspb.BinaryReader): DiscreteControlDESE;
}

export namespace DiscreteControlDESE {
  export type AsObject = {
    logicalnodeforcontrol?: commonmodule_commonmodule_pb.LogicalNodeForControl.AsObject,
    control?: EVSEPoint.AsObject,
  }
}

export class EVSEDiscreteControl extends jspb.Message {
  getControlvalue(): commonmodule_commonmodule_pb.ControlValue | undefined;
  setControlvalue(value?: commonmodule_commonmodule_pb.ControlValue): EVSEDiscreteControl;
  hasControlvalue(): boolean;
  clearControlvalue(): EVSEDiscreteControl;

  getDiscretecontroldeseList(): Array<DiscreteControlDESE>;
  setDiscretecontroldeseList(value: Array<DiscreteControlDESE>): EVSEDiscreteControl;
  clearDiscretecontroldeseList(): EVSEDiscreteControl;
  addDiscretecontroldese(value?: DiscreteControlDESE, index?: number): DiscreteControlDESE;

  getCheck(): commonmodule_commonmodule_pb.CheckConditions | undefined;
  setCheck(value?: commonmodule_commonmodule_pb.CheckConditions): EVSEDiscreteControl;
  hasCheck(): boolean;
  clearCheck(): EVSEDiscreteControl;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEDiscreteControl.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEDiscreteControl): EVSEDiscreteControl.AsObject;
  static serializeBinaryToWriter(message: EVSEDiscreteControl, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEDiscreteControl;
  static deserializeBinaryFromReader(message: EVSEDiscreteControl, reader: jspb.BinaryReader): EVSEDiscreteControl;
}

export namespace EVSEDiscreteControl {
  export type AsObject = {
    controlvalue?: commonmodule_commonmodule_pb.ControlValue.AsObject,
    discretecontroldeseList: Array<DiscreteControlDESE.AsObject>,
    check?: commonmodule_commonmodule_pb.CheckConditions.AsObject,
  }
}

export class EVSEDiscreteControlProfile extends jspb.Message {
  getControlmessageinfo(): commonmodule_commonmodule_pb.ControlMessageInfo | undefined;
  setControlmessageinfo(value?: commonmodule_commonmodule_pb.ControlMessageInfo): EVSEDiscreteControlProfile;
  hasControlmessageinfo(): boolean;
  clearControlmessageinfo(): EVSEDiscreteControlProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSEDiscreteControlProfile;
  hasEvse(): boolean;
  clearEvse(): EVSEDiscreteControlProfile;

  getEvsediscretecontrol(): EVSEDiscreteControl | undefined;
  setEvsediscretecontrol(value?: EVSEDiscreteControl): EVSEDiscreteControlProfile;
  hasEvsediscretecontrol(): boolean;
  clearEvsediscretecontrol(): EVSEDiscreteControlProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEDiscreteControlProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEDiscreteControlProfile): EVSEDiscreteControlProfile.AsObject;
  static serializeBinaryToWriter(message: EVSEDiscreteControlProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEDiscreteControlProfile;
  static deserializeBinaryFromReader(message: EVSEDiscreteControlProfile, reader: jspb.BinaryReader): EVSEDiscreteControlProfile;
}

export namespace EVSEDiscreteControlProfile {
  export type AsObject = {
    controlmessageinfo?: commonmodule_commonmodule_pb.ControlMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsediscretecontrol?: EVSEDiscreteControl.AsObject,
  }
}

export class EVSEPointStatus extends jspb.Message {
  getFunction(): EVSEFunction | undefined;
  setFunction(value?: EVSEFunction): EVSEPointStatus;
  hasFunction(): boolean;
  clearFunction(): EVSEPointStatus;

  getMode(): commonmodule_commonmodule_pb.ENG_GridConnectModeKind | undefined;
  setMode(value?: commonmodule_commonmodule_pb.ENG_GridConnectModeKind): EVSEPointStatus;
  hasMode(): boolean;
  clearMode(): EVSEPointStatus;

  getRamprates(): commonmodule_commonmodule_pb.RampRate | undefined;
  setRamprates(value?: commonmodule_commonmodule_pb.RampRate): EVSEPointStatus;
  hasRamprates(): boolean;
  clearRamprates(): EVSEPointStatus;

  getReset(): commonmodule_commonmodule_pb.ControlSPC | undefined;
  setReset(value?: commonmodule_commonmodule_pb.ControlSPC): EVSEPointStatus;
  hasReset(): boolean;
  clearReset(): EVSEPointStatus;

  getState(): Optional_ChargingStateKind | undefined;
  setState(value?: Optional_ChargingStateKind): EVSEPointStatus;
  hasState(): boolean;
  clearState(): EVSEPointStatus;

  getEnterserviceoperation(): commonmodule_commonmodule_pb.EnterServiceAPC | undefined;
  setEnterserviceoperation(value?: commonmodule_commonmodule_pb.EnterServiceAPC): EVSEPointStatus;
  hasEnterserviceoperation(): boolean;
  clearEnterserviceoperation(): EVSEPointStatus;

  getHzwoperation(): commonmodule_commonmodule_pb.HzWAPC | undefined;
  setHzwoperation(value?: commonmodule_commonmodule_pb.HzWAPC): EVSEPointStatus;
  hasHzwoperation(): boolean;
  clearHzwoperation(): EVSEPointStatus;

  getLimitwoperation(): commonmodule_commonmodule_pb.LimitWAPC | undefined;
  setLimitwoperation(value?: commonmodule_commonmodule_pb.LimitWAPC): EVSEPointStatus;
  hasLimitwoperation(): boolean;
  clearLimitwoperation(): EVSEPointStatus;

  getPfoperation(): commonmodule_commonmodule_pb.PFSPC | undefined;
  setPfoperation(value?: commonmodule_commonmodule_pb.PFSPC): EVSEPointStatus;
  hasPfoperation(): boolean;
  clearPfoperation(): EVSEPointStatus;

  getTmhztripoperation(): commonmodule_commonmodule_pb.TmHzCSG | undefined;
  setTmhztripoperation(value?: commonmodule_commonmodule_pb.TmHzCSG): EVSEPointStatus;
  hasTmhztripoperation(): boolean;
  clearTmhztripoperation(): EVSEPointStatus;

  getTmvolttripoperation(): commonmodule_commonmodule_pb.TmVoltCSG | undefined;
  setTmvolttripoperation(value?: commonmodule_commonmodule_pb.TmVoltCSG): EVSEPointStatus;
  hasTmvolttripoperation(): boolean;
  clearTmvolttripoperation(): EVSEPointStatus;

  getVaroperation(): commonmodule_commonmodule_pb.VarSPC | undefined;
  setVaroperation(value?: commonmodule_commonmodule_pb.VarSPC): EVSEPointStatus;
  hasVaroperation(): boolean;
  clearVaroperation(): EVSEPointStatus;

  getVoltvaroperation(): commonmodule_commonmodule_pb.VoltVarCSG | undefined;
  setVoltvaroperation(value?: commonmodule_commonmodule_pb.VoltVarCSG): EVSEPointStatus;
  hasVoltvaroperation(): boolean;
  clearVoltvaroperation(): EVSEPointStatus;

  getVoltwoperation(): commonmodule_commonmodule_pb.VoltWCSG | undefined;
  setVoltwoperation(value?: commonmodule_commonmodule_pb.VoltWCSG): EVSEPointStatus;
  hasVoltwoperation(): boolean;
  clearVoltwoperation(): EVSEPointStatus;

  getWvaroperation(): commonmodule_commonmodule_pb.WVarCSG | undefined;
  setWvaroperation(value?: commonmodule_commonmodule_pb.WVarCSG): EVSEPointStatus;
  hasWvaroperation(): boolean;
  clearWvaroperation(): EVSEPointStatus;

  getWoperation(): commonmodule_commonmodule_pb.WSPC | undefined;
  setWoperation(value?: commonmodule_commonmodule_pb.WSPC): EVSEPointStatus;
  hasWoperation(): boolean;
  clearWoperation(): EVSEPointStatus;

  getNorestricenable(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setNorestricenable(value?: commonmodule_commonmodule_pb.StatusSPS): EVSEPointStatus;
  hasNorestricenable(): boolean;
  clearNorestricenable(): EVSEPointStatus;

  getChargecontrolenable(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setChargecontrolenable(value?: commonmodule_commonmodule_pb.StatusSPS): EVSEPointStatus;
  hasChargecontrolenable(): boolean;
  clearChargecontrolenable(): EVSEPointStatus;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEPointStatus.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEPointStatus): EVSEPointStatus.AsObject;
  static serializeBinaryToWriter(message: EVSEPointStatus, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEPointStatus;
  static deserializeBinaryFromReader(message: EVSEPointStatus, reader: jspb.BinaryReader): EVSEPointStatus;
}

export namespace EVSEPointStatus {
  export type AsObject = {
    pb_function?: EVSEFunction.AsObject,
    mode?: commonmodule_commonmodule_pb.ENG_GridConnectModeKind.AsObject,
    ramprates?: commonmodule_commonmodule_pb.RampRate.AsObject,
    reset?: commonmodule_commonmodule_pb.ControlSPC.AsObject,
    state?: Optional_ChargingStateKind.AsObject,
    enterserviceoperation?: commonmodule_commonmodule_pb.EnterServiceAPC.AsObject,
    hzwoperation?: commonmodule_commonmodule_pb.HzWAPC.AsObject,
    limitwoperation?: commonmodule_commonmodule_pb.LimitWAPC.AsObject,
    pfoperation?: commonmodule_commonmodule_pb.PFSPC.AsObject,
    tmhztripoperation?: commonmodule_commonmodule_pb.TmHzCSG.AsObject,
    tmvolttripoperation?: commonmodule_commonmodule_pb.TmVoltCSG.AsObject,
    varoperation?: commonmodule_commonmodule_pb.VarSPC.AsObject,
    voltvaroperation?: commonmodule_commonmodule_pb.VoltVarCSG.AsObject,
    voltwoperation?: commonmodule_commonmodule_pb.VoltWCSG.AsObject,
    wvaroperation?: commonmodule_commonmodule_pb.WVarCSG.AsObject,
    woperation?: commonmodule_commonmodule_pb.WSPC.AsObject,
    norestricenable?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    chargecontrolenable?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
  }
}

export class Optional_EVACConnectionStateKind extends jspb.Message {
  getValue(): EVACConnectionStateKind;
  setValue(value: EVACConnectionStateKind): Optional_EVACConnectionStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVACConnectionStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVACConnectionStateKind): Optional_EVACConnectionStateKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVACConnectionStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVACConnectionStateKind;
  static deserializeBinaryFromReader(message: Optional_EVACConnectionStateKind, reader: jspb.BinaryReader): Optional_EVACConnectionStateKind;
}

export namespace Optional_EVACConnectionStateKind {
  export type AsObject = {
    value: EVACConnectionStateKind,
  }
}

export class ENS_EVACConnectionStateKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVACConnectionStateKind;
  hasQ(): boolean;
  clearQ(): ENS_EVACConnectionStateKind;

  getStval(): EVACConnectionStateKind;
  setStval(value: EVACConnectionStateKind): ENS_EVACConnectionStateKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVACConnectionStateKind;
  hasT(): boolean;
  clearT(): ENS_EVACConnectionStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVACConnectionStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVACConnectionStateKind): ENS_EVACConnectionStateKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVACConnectionStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVACConnectionStateKind;
  static deserializeBinaryFromReader(message: ENS_EVACConnectionStateKind, reader: jspb.BinaryReader): ENS_EVACConnectionStateKind;
}

export namespace ENS_EVACConnectionStateKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVACConnectionStateKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVACPlugStateKind extends jspb.Message {
  getValue(): EVACPlugStateKind;
  setValue(value: EVACPlugStateKind): Optional_EVACPlugStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVACPlugStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVACPlugStateKind): Optional_EVACPlugStateKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVACPlugStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVACPlugStateKind;
  static deserializeBinaryFromReader(message: Optional_EVACPlugStateKind, reader: jspb.BinaryReader): Optional_EVACPlugStateKind;
}

export namespace Optional_EVACPlugStateKind {
  export type AsObject = {
    value: EVACPlugStateKind,
  }
}

export class ENS_EVACPlugStateKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVACPlugStateKind;
  hasQ(): boolean;
  clearQ(): ENS_EVACPlugStateKind;

  getStval(): EVACPlugStateKind;
  setStval(value: EVACPlugStateKind): ENS_EVACPlugStateKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVACPlugStateKind;
  hasT(): boolean;
  clearT(): ENS_EVACPlugStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVACPlugStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVACPlugStateKind): ENS_EVACPlugStateKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVACPlugStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVACPlugStateKind;
  static deserializeBinaryFromReader(message: ENS_EVACPlugStateKind, reader: jspb.BinaryReader): ENS_EVACPlugStateKind;
}

export namespace ENS_EVACPlugStateKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVACPlugStateKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVACCableCapabilityKind extends jspb.Message {
  getValue(): EVACCableCapabilityKind;
  setValue(value: EVACCableCapabilityKind): Optional_EVACCableCapabilityKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVACCableCapabilityKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVACCableCapabilityKind): Optional_EVACCableCapabilityKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVACCableCapabilityKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVACCableCapabilityKind;
  static deserializeBinaryFromReader(message: Optional_EVACCableCapabilityKind, reader: jspb.BinaryReader): Optional_EVACCableCapabilityKind;
}

export namespace Optional_EVACCableCapabilityKind {
  export type AsObject = {
    value: EVACCableCapabilityKind,
  }
}

export class ENS_EVACCableCapabilityKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVACCableCapabilityKind;
  hasQ(): boolean;
  clearQ(): ENS_EVACCableCapabilityKind;

  getStval(): EVACCableCapabilityKind;
  setStval(value: EVACCableCapabilityKind): ENS_EVACCableCapabilityKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVACCableCapabilityKind;
  hasT(): boolean;
  clearT(): ENS_EVACCableCapabilityKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVACCableCapabilityKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVACCableCapabilityKind): ENS_EVACCableCapabilityKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVACCableCapabilityKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVACCableCapabilityKind;
  static deserializeBinaryFromReader(message: ENS_EVACCableCapabilityKind, reader: jspb.BinaryReader): ENS_EVACCableCapabilityKind;
}

export namespace ENS_EVACCableCapabilityKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVACCableCapabilityKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVConnectionChargingKind extends jspb.Message {
  getValue(): EVConnectionChargingKind;
  setValue(value: EVConnectionChargingKind): Optional_EVConnectionChargingKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVConnectionChargingKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVConnectionChargingKind): Optional_EVConnectionChargingKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVConnectionChargingKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVConnectionChargingKind;
  static deserializeBinaryFromReader(message: Optional_EVConnectionChargingKind, reader: jspb.BinaryReader): Optional_EVConnectionChargingKind;
}

export namespace Optional_EVConnectionChargingKind {
  export type AsObject = {
    value: EVConnectionChargingKind,
  }
}

export class ENS_EVConnectionChargingKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVConnectionChargingKind;
  hasQ(): boolean;
  clearQ(): ENS_EVConnectionChargingKind;

  getStval(): EVConnectionChargingKind;
  setStval(value: EVConnectionChargingKind): ENS_EVConnectionChargingKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVConnectionChargingKind;
  hasT(): boolean;
  clearT(): ENS_EVConnectionChargingKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVConnectionChargingKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVConnectionChargingKind): ENS_EVConnectionChargingKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVConnectionChargingKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVConnectionChargingKind;
  static deserializeBinaryFromReader(message: ENS_EVConnectionChargingKind, reader: jspb.BinaryReader): ENS_EVConnectionChargingKind;
}

export namespace ENS_EVConnectionChargingKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVConnectionChargingKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class EventAndStatusDEEV extends jspb.Message {
  getLogicalnodeforeventandstatus(): commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus | undefined;
  setLogicalnodeforeventandstatus(value?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus): EventAndStatusDEEV;
  hasLogicalnodeforeventandstatus(): boolean;
  clearLogicalnodeforeventandstatus(): EventAndStatusDEEV;

  getEvid(): google_protobuf_wrappers_pb.StringValue | undefined;
  setEvid(value?: google_protobuf_wrappers_pb.StringValue): EventAndStatusDEEV;
  hasEvid(): boolean;
  clearEvid(): EventAndStatusDEEV;

  getEmaid(): google_protobuf_wrappers_pb.StringValue | undefined;
  setEmaid(value?: google_protobuf_wrappers_pb.StringValue): EventAndStatusDEEV;
  hasEmaid(): boolean;
  clearEmaid(): EventAndStatusDEEV;

  getConntypsel(): ENS_EVConnectionChargingKind | undefined;
  setConntypsel(value?: ENS_EVConnectionChargingKind): EventAndStatusDEEV;
  hasConntypsel(): boolean;
  clearConntypsel(): EventAndStatusDEEV;

  getDpttm(): commonmodule_commonmodule_pb.ClearingTime | undefined;
  setDpttm(value?: commonmodule_commonmodule_pb.ClearingTime): EventAndStatusDEEV;
  hasDpttm(): boolean;
  clearDpttm(): EventAndStatusDEEV;

  getWhreq(): commonmodule_commonmodule_pb.MV | undefined;
  setWhreq(value?: commonmodule_commonmodule_pb.MV): EventAndStatusDEEV;
  hasWhreq(): boolean;
  clearWhreq(): EventAndStatusDEEV;

  getWhavail(): commonmodule_commonmodule_pb.MV | undefined;
  setWhavail(value?: commonmodule_commonmodule_pb.MV): EventAndStatusDEEV;
  hasWhavail(): boolean;
  clearWhavail(): EventAndStatusDEEV;

  getSoc(): commonmodule_commonmodule_pb.MV | undefined;
  setSoc(value?: commonmodule_commonmodule_pb.MV): EventAndStatusDEEV;
  hasSoc(): boolean;
  clearSoc(): EventAndStatusDEEV;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EventAndStatusDEEV.AsObject;
  static toObject(includeInstance: boolean, msg: EventAndStatusDEEV): EventAndStatusDEEV.AsObject;
  static serializeBinaryToWriter(message: EventAndStatusDEEV, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EventAndStatusDEEV;
  static deserializeBinaryFromReader(message: EventAndStatusDEEV, reader: jspb.BinaryReader): EventAndStatusDEEV;
}

export namespace EventAndStatusDEEV {
  export type AsObject = {
    logicalnodeforeventandstatus?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.AsObject,
    evid?: google_protobuf_wrappers_pb.StringValue.AsObject,
    emaid?: google_protobuf_wrappers_pb.StringValue.AsObject,
    conntypsel?: ENS_EVConnectionChargingKind.AsObject,
    dpttm?: commonmodule_commonmodule_pb.ClearingTime.AsObject,
    whreq?: commonmodule_commonmodule_pb.MV.AsObject,
    whavail?: commonmodule_commonmodule_pb.MV.AsObject,
    soc?: commonmodule_commonmodule_pb.MV.AsObject,
  }
}

export class EventAndStatusDEAO extends jspb.Message {
  getLogicalnodeforeventandstatus(): commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus | undefined;
  setLogicalnodeforeventandstatus(value?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus): EventAndStatusDEAO;
  hasLogicalnodeforeventandstatus(): boolean;
  clearLogicalnodeforeventandstatus(): EventAndStatusDEAO;

  getEventandstatusdeev(): EventAndStatusDEEV | undefined;
  setEventandstatusdeev(value?: EventAndStatusDEEV): EventAndStatusDEAO;
  hasEventandstatusdeev(): boolean;
  clearEventandstatusdeev(): EventAndStatusDEAO;

  getDigcomm(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setDigcomm(value?: commonmodule_commonmodule_pb.StatusSPS): EventAndStatusDEAO;
  hasDigcomm(): boolean;
  clearDigcomm(): EventAndStatusDEAO;

  getConnst(): ENS_EVACConnectionStateKind | undefined;
  setConnst(value?: ENS_EVACConnectionStateKind): EventAndStatusDEAO;
  hasConnst(): boolean;
  clearConnst(): EventAndStatusDEAO;

  getPlgstac(): ENS_EVACPlugStateKind | undefined;
  setPlgstac(value?: ENS_EVACPlugStateKind): EventAndStatusDEAO;
  hasPlgstac(): boolean;
  clearPlgstac(): EventAndStatusDEAO;

  getCabrtgac(): ENS_EVACCableCapabilityKind | undefined;
  setCabrtgac(value?: ENS_EVACCableCapabilityKind): EventAndStatusDEAO;
  hasCabrtgac(): boolean;
  clearCabrtgac(): EventAndStatusDEAO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EventAndStatusDEAO.AsObject;
  static toObject(includeInstance: boolean, msg: EventAndStatusDEAO): EventAndStatusDEAO.AsObject;
  static serializeBinaryToWriter(message: EventAndStatusDEAO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EventAndStatusDEAO;
  static deserializeBinaryFromReader(message: EventAndStatusDEAO, reader: jspb.BinaryReader): EventAndStatusDEAO;
}

export namespace EventAndStatusDEAO {
  export type AsObject = {
    logicalnodeforeventandstatus?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.AsObject,
    eventandstatusdeev?: EventAndStatusDEEV.AsObject,
    digcomm?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    connst?: ENS_EVACConnectionStateKind.AsObject,
    plgstac?: ENS_EVACPlugStateKind.AsObject,
    cabrtgac?: ENS_EVACCableCapabilityKind.AsObject,
  }
}

export class Optional_EVDCCableCapabilityKind extends jspb.Message {
  getValue(): EVDCCableCapabilityKind;
  setValue(value: EVDCCableCapabilityKind): Optional_EVDCCableCapabilityKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVDCCableCapabilityKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVDCCableCapabilityKind): Optional_EVDCCableCapabilityKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVDCCableCapabilityKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVDCCableCapabilityKind;
  static deserializeBinaryFromReader(message: Optional_EVDCCableCapabilityKind, reader: jspb.BinaryReader): Optional_EVDCCableCapabilityKind;
}

export namespace Optional_EVDCCableCapabilityKind {
  export type AsObject = {
    value: EVDCCableCapabilityKind,
  }
}

export class ENS_EVDCCableCapabilityKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVDCCableCapabilityKind;
  hasQ(): boolean;
  clearQ(): ENS_EVDCCableCapabilityKind;

  getStval(): EVDCCableCapabilityKind;
  setStval(value: EVDCCableCapabilityKind): ENS_EVDCCableCapabilityKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVDCCableCapabilityKind;
  hasT(): boolean;
  clearT(): ENS_EVDCCableCapabilityKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVDCCableCapabilityKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVDCCableCapabilityKind): ENS_EVDCCableCapabilityKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVDCCableCapabilityKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVDCCableCapabilityKind;
  static deserializeBinaryFromReader(message: ENS_EVDCCableCapabilityKind, reader: jspb.BinaryReader): ENS_EVDCCableCapabilityKind;
}

export namespace ENS_EVDCCableCapabilityKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVDCCableCapabilityKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVDCConnectionStateAKind extends jspb.Message {
  getValue(): EVDCConnectionStateAKind;
  setValue(value: EVDCConnectionStateAKind): Optional_EVDCConnectionStateAKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVDCConnectionStateAKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVDCConnectionStateAKind): Optional_EVDCConnectionStateAKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVDCConnectionStateAKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVDCConnectionStateAKind;
  static deserializeBinaryFromReader(message: Optional_EVDCConnectionStateAKind, reader: jspb.BinaryReader): Optional_EVDCConnectionStateAKind;
}

export namespace Optional_EVDCConnectionStateAKind {
  export type AsObject = {
    value: EVDCConnectionStateAKind,
  }
}

export class ENS_EVDCConnectionStateAKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVDCConnectionStateAKind;
  hasQ(): boolean;
  clearQ(): ENS_EVDCConnectionStateAKind;

  getStval(): EVDCConnectionStateAKind;
  setStval(value: EVDCConnectionStateAKind): ENS_EVDCConnectionStateAKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVDCConnectionStateAKind;
  hasT(): boolean;
  clearT(): ENS_EVDCConnectionStateAKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVDCConnectionStateAKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVDCConnectionStateAKind): ENS_EVDCConnectionStateAKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVDCConnectionStateAKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVDCConnectionStateAKind;
  static deserializeBinaryFromReader(message: ENS_EVDCConnectionStateAKind, reader: jspb.BinaryReader): ENS_EVDCConnectionStateAKind;
}

export namespace ENS_EVDCConnectionStateAKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVDCConnectionStateAKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVDCConnectionStateCKind extends jspb.Message {
  getValue(): EVDCConnectionStateCKind;
  setValue(value: EVDCConnectionStateCKind): Optional_EVDCConnectionStateCKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVDCConnectionStateCKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVDCConnectionStateCKind): Optional_EVDCConnectionStateCKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVDCConnectionStateCKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVDCConnectionStateCKind;
  static deserializeBinaryFromReader(message: Optional_EVDCConnectionStateCKind, reader: jspb.BinaryReader): Optional_EVDCConnectionStateCKind;
}

export namespace Optional_EVDCConnectionStateCKind {
  export type AsObject = {
    value: EVDCConnectionStateCKind,
  }
}

export class ENS_EVDCConnectionStateCKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVDCConnectionStateCKind;
  hasQ(): boolean;
  clearQ(): ENS_EVDCConnectionStateCKind;

  getStval(): EVDCConnectionStateCKind;
  setStval(value: EVDCConnectionStateCKind): ENS_EVDCConnectionStateCKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVDCConnectionStateCKind;
  hasT(): boolean;
  clearT(): ENS_EVDCConnectionStateCKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVDCConnectionStateCKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVDCConnectionStateCKind): ENS_EVDCConnectionStateCKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVDCConnectionStateCKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVDCConnectionStateCKind;
  static deserializeBinaryFromReader(message: ENS_EVDCConnectionStateCKind, reader: jspb.BinaryReader): ENS_EVDCConnectionStateCKind;
}

export namespace ENS_EVDCConnectionStateCKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVDCConnectionStateCKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class Optional_EVDCPlugStateKind extends jspb.Message {
  getValue(): EVDCPlugStateKind;
  setValue(value: EVDCPlugStateKind): Optional_EVDCPlugStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Optional_EVDCPlugStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: Optional_EVDCPlugStateKind): Optional_EVDCPlugStateKind.AsObject;
  static serializeBinaryToWriter(message: Optional_EVDCPlugStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Optional_EVDCPlugStateKind;
  static deserializeBinaryFromReader(message: Optional_EVDCPlugStateKind, reader: jspb.BinaryReader): Optional_EVDCPlugStateKind;
}

export namespace Optional_EVDCPlugStateKind {
  export type AsObject = {
    value: EVDCPlugStateKind,
  }
}

export class ENS_EVDCPlugStateKind extends jspb.Message {
  getQ(): commonmodule_commonmodule_pb.Quality | undefined;
  setQ(value?: commonmodule_commonmodule_pb.Quality): ENS_EVDCPlugStateKind;
  hasQ(): boolean;
  clearQ(): ENS_EVDCPlugStateKind;

  getStval(): EVDCPlugStateKind;
  setStval(value: EVDCPlugStateKind): ENS_EVDCPlugStateKind;

  getT(): commonmodule_commonmodule_pb.Timestamp | undefined;
  setT(value?: commonmodule_commonmodule_pb.Timestamp): ENS_EVDCPlugStateKind;
  hasT(): boolean;
  clearT(): ENS_EVDCPlugStateKind;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ENS_EVDCPlugStateKind.AsObject;
  static toObject(includeInstance: boolean, msg: ENS_EVDCPlugStateKind): ENS_EVDCPlugStateKind.AsObject;
  static serializeBinaryToWriter(message: ENS_EVDCPlugStateKind, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ENS_EVDCPlugStateKind;
  static deserializeBinaryFromReader(message: ENS_EVDCPlugStateKind, reader: jspb.BinaryReader): ENS_EVDCPlugStateKind;
}

export namespace ENS_EVDCPlugStateKind {
  export type AsObject = {
    q?: commonmodule_commonmodule_pb.Quality.AsObject,
    stval: EVDCPlugStateKind,
    t?: commonmodule_commonmodule_pb.Timestamp.AsObject,
  }
}

export class EventAndStatusDEDO extends jspb.Message {
  getLogicalnodeforeventandstatus(): commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus | undefined;
  setLogicalnodeforeventandstatus(value?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus): EventAndStatusDEDO;
  hasLogicalnodeforeventandstatus(): boolean;
  clearLogicalnodeforeventandstatus(): EventAndStatusDEDO;

  getEventandstatusdeev(): EventAndStatusDEEV | undefined;
  setEventandstatusdeev(value?: EventAndStatusDEEV): EventAndStatusDEDO;
  hasEventandstatusdeev(): boolean;
  clearEventandstatusdeev(): EventAndStatusDEDO;

  getCabrtgdc(): ENS_EVDCCableCapabilityKind | undefined;
  setCabrtgdc(value?: ENS_EVDCCableCapabilityKind): EventAndStatusDEDO;
  hasCabrtgdc(): boolean;
  clearCabrtgdc(): EventAndStatusDEDO;

  getConnsta(): ENS_EVDCConnectionStateAKind | undefined;
  setConnsta(value?: ENS_EVDCConnectionStateAKind): EventAndStatusDEDO;
  hasConnsta(): boolean;
  clearConnsta(): EventAndStatusDEDO;

  getConnstc(): ENS_EVDCConnectionStateCKind | undefined;
  setConnstc(value?: ENS_EVDCConnectionStateCKind): EventAndStatusDEDO;
  hasConnstc(): boolean;
  clearConnstc(): EventAndStatusDEDO;

  getPlgstdc(): ENS_EVDCPlugStateKind | undefined;
  setPlgstdc(value?: ENS_EVDCPlugStateKind): EventAndStatusDEDO;
  hasPlgstdc(): boolean;
  clearPlgstdc(): EventAndStatusDEDO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EventAndStatusDEDO.AsObject;
  static toObject(includeInstance: boolean, msg: EventAndStatusDEDO): EventAndStatusDEDO.AsObject;
  static serializeBinaryToWriter(message: EventAndStatusDEDO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EventAndStatusDEDO;
  static deserializeBinaryFromReader(message: EventAndStatusDEDO, reader: jspb.BinaryReader): EventAndStatusDEDO;
}

export namespace EventAndStatusDEDO {
  export type AsObject = {
    logicalnodeforeventandstatus?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.AsObject,
    eventandstatusdeev?: EventAndStatusDEEV.AsObject,
    cabrtgdc?: ENS_EVDCCableCapabilityKind.AsObject,
    connsta?: ENS_EVDCConnectionStateAKind.AsObject,
    connstc?: ENS_EVDCConnectionStateCKind.AsObject,
    plgstdc?: ENS_EVDCPlugStateKind.AsObject,
  }
}

export class EventAndStatusDESE extends jspb.Message {
  getLogicalnodeforeventandstatus(): commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus | undefined;
  setLogicalnodeforeventandstatus(value?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus): EventAndStatusDESE;
  hasLogicalnodeforeventandstatus(): boolean;
  clearLogicalnodeforeventandstatus(): EventAndStatusDESE;

  getEventandstatusdeao(): EventAndStatusDEAO | undefined;
  setEventandstatusdeao(value?: EventAndStatusDEAO): EventAndStatusDESE;
  hasEventandstatusdeao(): boolean;
  clearEventandstatusdeao(): EventAndStatusDESE;

  getEventandstatusdedo(): EventAndStatusDEDO | undefined;
  setEventandstatusdedo(value?: EventAndStatusDEDO): EventAndStatusDESE;
  hasEventandstatusdedo(): boolean;
  clearEventandstatusdedo(): EventAndStatusDESE;

  getIsotestflt(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setIsotestflt(value?: commonmodule_commonmodule_pb.StatusSPS): EventAndStatusDESE;
  hasIsotestflt(): boolean;
  clearIsotestflt(): EventAndStatusDESE;

  getSctestflt(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setSctestflt(value?: commonmodule_commonmodule_pb.StatusSPS): EventAndStatusDESE;
  hasSctestflt(): boolean;
  clearSctestflt(): EventAndStatusDESE;

  getDigcommlos(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setDigcommlos(value?: commonmodule_commonmodule_pb.StatusSPS): EventAndStatusDESE;
  hasDigcommlos(): boolean;
  clearDigcommlos(): EventAndStatusDESE;

  getWlddet(): commonmodule_commonmodule_pb.StatusSPS | undefined;
  setWlddet(value?: commonmodule_commonmodule_pb.StatusSPS): EventAndStatusDESE;
  hasWlddet(): boolean;
  clearWlddet(): EventAndStatusDESE;

  getPointstatus(): EVSEPointStatus | undefined;
  setPointstatus(value?: EVSEPointStatus): EventAndStatusDESE;
  hasPointstatus(): boolean;
  clearPointstatus(): EventAndStatusDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EventAndStatusDESE.AsObject;
  static toObject(includeInstance: boolean, msg: EventAndStatusDESE): EventAndStatusDESE.AsObject;
  static serializeBinaryToWriter(message: EventAndStatusDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EventAndStatusDESE;
  static deserializeBinaryFromReader(message: EventAndStatusDESE, reader: jspb.BinaryReader): EventAndStatusDESE;
}

export namespace EventAndStatusDESE {
  export type AsObject = {
    logicalnodeforeventandstatus?: commonmodule_commonmodule_pb.LogicalNodeForEventAndStatus.AsObject,
    eventandstatusdeao?: EventAndStatusDEAO.AsObject,
    eventandstatusdedo?: EventAndStatusDEDO.AsObject,
    isotestflt?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    sctestflt?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    digcommlos?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    wlddet?: commonmodule_commonmodule_pb.StatusSPS.AsObject,
    pointstatus?: EVSEPointStatus.AsObject,
  }
}

export class EVSEEvent extends jspb.Message {
  getEventvalue(): commonmodule_commonmodule_pb.EventValue | undefined;
  setEventvalue(value?: commonmodule_commonmodule_pb.EventValue): EVSEEvent;
  hasEventvalue(): boolean;
  clearEventvalue(): EVSEEvent;

  getEventandstatusdeseList(): Array<EventAndStatusDESE>;
  setEventandstatusdeseList(value: Array<EventAndStatusDESE>): EVSEEvent;
  clearEventandstatusdeseList(): EVSEEvent;
  addEventandstatusdese(value?: EventAndStatusDESE, index?: number): EventAndStatusDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEEvent.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEEvent): EVSEEvent.AsObject;
  static serializeBinaryToWriter(message: EVSEEvent, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEEvent;
  static deserializeBinaryFromReader(message: EVSEEvent, reader: jspb.BinaryReader): EVSEEvent;
}

export namespace EVSEEvent {
  export type AsObject = {
    eventvalue?: commonmodule_commonmodule_pb.EventValue.AsObject,
    eventandstatusdeseList: Array<EventAndStatusDESE.AsObject>,
  }
}

export class EVSEEventProfile extends jspb.Message {
  getEventmessageinfo(): commonmodule_commonmodule_pb.EventMessageInfo | undefined;
  setEventmessageinfo(value?: commonmodule_commonmodule_pb.EventMessageInfo): EVSEEventProfile;
  hasEventmessageinfo(): boolean;
  clearEventmessageinfo(): EVSEEventProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSEEventProfile;
  hasEvse(): boolean;
  clearEvse(): EVSEEventProfile;

  getEvseevent(): EVSEEvent | undefined;
  setEvseevent(value?: EVSEEvent): EVSEEventProfile;
  hasEvseevent(): boolean;
  clearEvseevent(): EVSEEventProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEEventProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEEventProfile): EVSEEventProfile.AsObject;
  static serializeBinaryToWriter(message: EVSEEventProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEEventProfile;
  static deserializeBinaryFromReader(message: EVSEEventProfile, reader: jspb.BinaryReader): EVSEEventProfile;
}

export namespace EVSEEventProfile {
  export type AsObject = {
    eventmessageinfo?: commonmodule_commonmodule_pb.EventMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evseevent?: EVSEEvent.AsObject,
  }
}

export class ReadingDEEV extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): ReadingDEEV;
  hasLogicalnode(): boolean;
  clearLogicalnode(): ReadingDEEV;

  getSoc(): commonmodule_commonmodule_pb.MV | undefined;
  setSoc(value?: commonmodule_commonmodule_pb.MV): ReadingDEEV;
  hasSoc(): boolean;
  clearSoc(): ReadingDEEV;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReadingDEEV.AsObject;
  static toObject(includeInstance: boolean, msg: ReadingDEEV): ReadingDEEV.AsObject;
  static serializeBinaryToWriter(message: ReadingDEEV, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReadingDEEV;
  static deserializeBinaryFromReader(message: ReadingDEEV, reader: jspb.BinaryReader): ReadingDEEV;
}

export namespace ReadingDEEV {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    soc?: commonmodule_commonmodule_pb.MV.AsObject,
  }
}

export class ReadingDEAO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): ReadingDEAO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): ReadingDEAO;

  getReadingdeev(): ReadingDEEV | undefined;
  setReadingdeev(value?: ReadingDEEV): ReadingDEAO;
  hasReadingdeev(): boolean;
  clearReadingdeev(): ReadingDEAO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReadingDEAO.AsObject;
  static toObject(includeInstance: boolean, msg: ReadingDEAO): ReadingDEAO.AsObject;
  static serializeBinaryToWriter(message: ReadingDEAO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReadingDEAO;
  static deserializeBinaryFromReader(message: ReadingDEAO, reader: jspb.BinaryReader): ReadingDEAO;
}

export namespace ReadingDEAO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    readingdeev?: ReadingDEEV.AsObject,
  }
}

export class ReadingDEDO extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): ReadingDEDO;
  hasLogicalnode(): boolean;
  clearLogicalnode(): ReadingDEDO;

  getReadingdeev(): ReadingDEEV | undefined;
  setReadingdeev(value?: ReadingDEEV): ReadingDEDO;
  hasReadingdeev(): boolean;
  clearReadingdeev(): ReadingDEDO;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ReadingDEDO.AsObject;
  static toObject(includeInstance: boolean, msg: ReadingDEDO): ReadingDEDO.AsObject;
  static serializeBinaryToWriter(message: ReadingDEDO, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ReadingDEDO;
  static deserializeBinaryFromReader(message: ReadingDEDO, reader: jspb.BinaryReader): ReadingDEDO;
}

export namespace ReadingDEDO {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    readingdeev?: ReadingDEEV.AsObject,
  }
}

export class EVSEReadingDESE extends jspb.Message {
  getLogicalnode(): commonmodule_commonmodule_pb.LogicalNode | undefined;
  setLogicalnode(value?: commonmodule_commonmodule_pb.LogicalNode): EVSEReadingDESE;
  hasLogicalnode(): boolean;
  clearLogicalnode(): EVSEReadingDESE;

  getReadingdeao(): ReadingDEAO | undefined;
  setReadingdeao(value?: ReadingDEAO): EVSEReadingDESE;
  hasReadingdeao(): boolean;
  clearReadingdeao(): EVSEReadingDESE;

  getReadingdedo(): ReadingDEDO | undefined;
  setReadingdedo(value?: ReadingDEDO): EVSEReadingDESE;
  hasReadingdedo(): boolean;
  clearReadingdedo(): EVSEReadingDESE;

  getChav(): commonmodule_commonmodule_pb.MV | undefined;
  setChav(value?: commonmodule_commonmodule_pb.MV): EVSEReadingDESE;
  hasChav(): boolean;
  clearChav(): EVSEReadingDESE;

  getChaa(): commonmodule_commonmodule_pb.MV | undefined;
  setChaa(value?: commonmodule_commonmodule_pb.MV): EVSEReadingDESE;
  hasChaa(): boolean;
  clearChaa(): EVSEReadingDESE;

  getChaw(): commonmodule_commonmodule_pb.MV | undefined;
  setChaw(value?: commonmodule_commonmodule_pb.MV): EVSEReadingDESE;
  hasChaw(): boolean;
  clearChaw(): EVSEReadingDESE;

  getChawh(): commonmodule_commonmodule_pb.MV | undefined;
  setChawh(value?: commonmodule_commonmodule_pb.MV): EVSEReadingDESE;
  hasChawh(): boolean;
  clearChawh(): EVSEReadingDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEReadingDESE.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEReadingDESE): EVSEReadingDESE.AsObject;
  static serializeBinaryToWriter(message: EVSEReadingDESE, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEReadingDESE;
  static deserializeBinaryFromReader(message: EVSEReadingDESE, reader: jspb.BinaryReader): EVSEReadingDESE;
}

export namespace EVSEReadingDESE {
  export type AsObject = {
    logicalnode?: commonmodule_commonmodule_pb.LogicalNode.AsObject,
    readingdeao?: ReadingDEAO.AsObject,
    readingdedo?: ReadingDEDO.AsObject,
    chav?: commonmodule_commonmodule_pb.MV.AsObject,
    chaa?: commonmodule_commonmodule_pb.MV.AsObject,
    chaw?: commonmodule_commonmodule_pb.MV.AsObject,
    chawh?: commonmodule_commonmodule_pb.MV.AsObject,
  }
}

export class EVSEReading extends jspb.Message {
  getConductingequipmentterminalreading(): commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading | undefined;
  setConductingequipmentterminalreading(value?: commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading): EVSEReading;
  hasConductingequipmentterminalreading(): boolean;
  clearConductingequipmentterminalreading(): EVSEReading;

  getReadingmmxu(): commonmodule_commonmodule_pb.ReadingMMXU | undefined;
  setReadingmmxu(value?: commonmodule_commonmodule_pb.ReadingMMXU): EVSEReading;
  hasReadingmmxu(): boolean;
  clearReadingmmxu(): EVSEReading;

  getReadingmmtr(): commonmodule_commonmodule_pb.ReadingMMTR | undefined;
  setReadingmmtr(value?: commonmodule_commonmodule_pb.ReadingMMTR): EVSEReading;
  hasReadingmmtr(): boolean;
  clearReadingmmtr(): EVSEReading;

  getEvsereadingdeseList(): Array<EVSEReadingDESE>;
  setEvsereadingdeseList(value: Array<EVSEReadingDESE>): EVSEReading;
  clearEvsereadingdeseList(): EVSEReading;
  addEvsereadingdese(value?: EVSEReadingDESE, index?: number): EVSEReadingDESE;

  getPhasemmtn(): commonmodule_commonmodule_pb.PhaseMMTN | undefined;
  setPhasemmtn(value?: commonmodule_commonmodule_pb.PhaseMMTN): EVSEReading;
  hasPhasemmtn(): boolean;
  clearPhasemmtn(): EVSEReading;

  getReadingmmdc(): commonmodule_commonmodule_pb.ReadingMMDC | undefined;
  setReadingmmdc(value?: commonmodule_commonmodule_pb.ReadingMMDC): EVSEReading;
  hasReadingmmdc(): boolean;
  clearReadingmmdc(): EVSEReading;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEReading.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEReading): EVSEReading.AsObject;
  static serializeBinaryToWriter(message: EVSEReading, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEReading;
  static deserializeBinaryFromReader(message: EVSEReading, reader: jspb.BinaryReader): EVSEReading;
}

export namespace EVSEReading {
  export type AsObject = {
    conductingequipmentterminalreading?: commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading.AsObject,
    readingmmxu?: commonmodule_commonmodule_pb.ReadingMMXU.AsObject,
    readingmmtr?: commonmodule_commonmodule_pb.ReadingMMTR.AsObject,
    evsereadingdeseList: Array<EVSEReadingDESE.AsObject>,
    phasemmtn?: commonmodule_commonmodule_pb.PhaseMMTN.AsObject,
    readingmmdc?: commonmodule_commonmodule_pb.ReadingMMDC.AsObject,
  }
}

export class EVSEReadingProfile extends jspb.Message {
  getReadingmessageinfo(): commonmodule_commonmodule_pb.ReadingMessageInfo | undefined;
  setReadingmessageinfo(value?: commonmodule_commonmodule_pb.ReadingMessageInfo): EVSEReadingProfile;
  hasReadingmessageinfo(): boolean;
  clearReadingmessageinfo(): EVSEReadingProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSEReadingProfile;
  hasEvse(): boolean;
  clearEvse(): EVSEReadingProfile;

  getEvsereading(): EVSEReading | undefined;
  setEvsereading(value?: EVSEReading): EVSEReadingProfile;
  hasEvsereading(): boolean;
  clearEvsereading(): EVSEReadingProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEReadingProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEReadingProfile): EVSEReadingProfile.AsObject;
  static serializeBinaryToWriter(message: EVSEReadingProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEReadingProfile;
  static deserializeBinaryFromReader(message: EVSEReadingProfile, reader: jspb.BinaryReader): EVSEReadingProfile;
}

export namespace EVSEReadingProfile {
  export type AsObject = {
    readingmessageinfo?: commonmodule_commonmodule_pb.ReadingMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsereading?: EVSEReading.AsObject,
  }
}

export class EVSEStatus extends jspb.Message {
  getStatusvalue(): commonmodule_commonmodule_pb.StatusValue | undefined;
  setStatusvalue(value?: commonmodule_commonmodule_pb.StatusValue): EVSEStatus;
  hasStatusvalue(): boolean;
  clearStatusvalue(): EVSEStatus;

  getEventandstatusdeseList(): Array<EventAndStatusDESE>;
  setEventandstatusdeseList(value: Array<EventAndStatusDESE>): EVSEStatus;
  clearEventandstatusdeseList(): EVSEStatus;
  addEventandstatusdese(value?: EventAndStatusDESE, index?: number): EventAndStatusDESE;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEStatus.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEStatus): EVSEStatus.AsObject;
  static serializeBinaryToWriter(message: EVSEStatus, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEStatus;
  static deserializeBinaryFromReader(message: EVSEStatus, reader: jspb.BinaryReader): EVSEStatus;
}

export namespace EVSEStatus {
  export type AsObject = {
    statusvalue?: commonmodule_commonmodule_pb.StatusValue.AsObject,
    eventandstatusdeseList: Array<EventAndStatusDESE.AsObject>,
  }
}

export class EVSEStatusProfile extends jspb.Message {
  getStatusmessageinfo(): commonmodule_commonmodule_pb.StatusMessageInfo | undefined;
  setStatusmessageinfo(value?: commonmodule_commonmodule_pb.StatusMessageInfo): EVSEStatusProfile;
  hasStatusmessageinfo(): boolean;
  clearStatusmessageinfo(): EVSEStatusProfile;

  getEvse(): EVSE | undefined;
  setEvse(value?: EVSE): EVSEStatusProfile;
  hasEvse(): boolean;
  clearEvse(): EVSEStatusProfile;

  getEvsestatus(): EVSEStatus | undefined;
  setEvsestatus(value?: EVSEStatus): EVSEStatusProfile;
  hasEvsestatus(): boolean;
  clearEvsestatus(): EVSEStatusProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EVSEStatusProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EVSEStatusProfile): EVSEStatusProfile.AsObject;
  static serializeBinaryToWriter(message: EVSEStatusProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EVSEStatusProfile;
  static deserializeBinaryFromReader(message: EVSEStatusProfile, reader: jspb.BinaryReader): EVSEStatusProfile;
}

export namespace EVSEStatusProfile {
  export type AsObject = {
    statusmessageinfo?: commonmodule_commonmodule_pb.StatusMessageInfo.AsObject,
    evse?: EVSE.AsObject,
    evsestatus?: EVSEStatus.AsObject,
  }
}

export enum ChargingStateKind { 
  CHARGINGSTATEKIND_UNDEFINED = 0,
  CHARGINGSTATEKIND_IDLE = 1,
  CHARGINGSTATEKIND_CHARGING = 2,
  CHARGINGSTATEKIND_EVCONNECTED = 3,
  CHARGINGSTATEKIND_SUSPENDEDEV = 4,
  CHARGINGSTATEKIND_SUSPENDEDEVSE = 5,
}
export enum EVACConnectionStateKind { 
  EVACCONNECTIONSTATEKIND_UNDEFINED = 0,
  EVACCONNECTIONSTATEKIND_STATEA = 1,
  EVACCONNECTIONSTATEKIND_STATEB = 2,
  EVACCONNECTIONSTATEKIND_STATEC = 3,
  EVACCONNECTIONSTATEKIND_STATED = 4,
  EVACCONNECTIONSTATEKIND_STATEE = 5,
  EVACCONNECTIONSTATEKIND_STATEF = 6,
}
export enum EVACPlugStateKind { 
  EVACPLUGSTATEKIND_UNDEFINED = 0,
  EVACPLUGSTATEKIND_DISCONNECTED = 1,
  EVACPLUGSTATEKIND_CONNECTEDANDUNLOCKED = 2,
  EVACPLUGSTATEKIND_CONNECTEDANDLOCKED = 3,
  EVACPLUGSTATEKIND_CONNECTED = 4,
}
export enum EVACCableCapabilityKind { 
  EVACCABLECAPABILITYKIND_UNDEFINED = 0,
  EVACCABLECAPABILITYKIND_13A = 1,
  EVACCABLECAPABILITYKIND_20A = 2,
  EVACCABLECAPABILITYKIND_32A = 3,
  EVACCABLECAPABILITYKIND_63TO70A = 4,
}
export enum EVConnectionChargingKind { 
  EVCONNECTIONCHARGINGKIND_UNDEFINED = 0,
  EVCONNECTIONCHARGINGKIND_SINGLEPHASE = 1,
  EVCONNECTIONCHARGINGKIND_THREEPHASE = 2,
  EVCONNECTIONCHARGINGKIND_SYSTEMA = 3,
  EVCONNECTIONCHARGINGKIND_SYSTEMB = 4,
  EVCONNECTIONCHARGINGKIND_SYSTEMC = 5,
}
export enum EVDCCableCapabilityKind { 
  EVDCCABLECAPABILITYKIND_UNDEFINED = 0,
  EVDCCABLECAPABILITYKIND_13A = 1,
  EVDCCABLECAPABILITYKIND_16TO20A = 2,
  EVDCCABLECAPABILITYKIND_30TO32A = 3,
  EVDCCABLECAPABILITYKIND_60TO63A = 4,
  EVDCCABLECAPABILITYKIND_70A = 5,
  EVDCCABLECAPABILITYKIND_80A = 6,
  EVDCCABLECAPABILITYKIND_125A = 7,
  EVDCCABLECAPABILITYKIND_200A = 8,
  EVDCCABLECAPABILITYKIND_250A = 9,
  EVDCCABLECAPABILITYKIND_400A = 10,
}
export enum EVDCConnectionStateAKind { 
  EVDCCONNECTIONSTATEAKIND_UNDEFINED = 0,
  EVDCCONNECTIONSTATEAKIND_DC_A = 1,
  EVDCCONNECTIONSTATEAKIND_DC_B1 = 2,
  EVDCCONNECTIONSTATEAKIND_DC_B2 = 3,
  EVDCCONNECTIONSTATEAKIND_DC_B3 = 4,
  EVDCCONNECTIONSTATEAKIND_DC_C = 5,
  EVDCCONNECTIONSTATEAKIND_DC_D = 6,
  EVDCCONNECTIONSTATEAKIND_DC_B_S1 = 7,
  EVDCCONNECTIONSTATEAKIND_DC_B_S2 = 8,
  EVDCCONNECTIONSTATEAKIND_DC_B_S3 = 9,
  EVDCCONNECTIONSTATEAKIND_DC_B_S4 = 10,
  EVDCCONNECTIONSTATEAKIND_DC_E = 11,
  EVDCCONNECTIONSTATEAKIND_DC_F = 12,
}
export enum EVDCConnectionStateCKind { 
  EVDCCONNECTIONSTATECKIND_UNDEFINED = 0,
  EVDCCONNECTIONSTATECKIND_STATEA = 1,
  EVDCCONNECTIONSTATECKIND_STATEB = 2,
  EVDCCONNECTIONSTATECKIND_STATEC = 3,
  EVDCCONNECTIONSTATECKIND_STATED = 4,
  EVDCCONNECTIONSTATECKIND_STATEE = 5,
  EVDCCONNECTIONSTATECKIND_STATEF = 6,
}
export enum EVDCPlugStateKind { 
  EVDCPLUGSTATEKIND_UNDEFINED = 0,
  EVDCPLUGSTATEKIND_DISCONNECTED = 1,
  EVDCPLUGSTATEKIND_CONNECTEDANDUNLOCKED = 2,
  EVDCPLUGSTATEKIND_CONNECTEDANDLOCKED = 3,
  EVDCPLUGSTATEKIND_CONNECTED = 4,
}
