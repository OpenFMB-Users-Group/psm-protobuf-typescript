import * as jspb from 'google-protobuf'

import * as uml_pb from '../uml_pb'; // proto import: "uml.proto"
import * as commonmodule_commonmodule_pb from '../commonmodule/commonmodule_pb'; // proto import: "commonmodule/commonmodule.proto"


export class EnvironmentReading extends jspb.Message {
  getConductingequipmentterminalreading(): commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading | undefined;
  setConductingequipmentterminalreading(value?: commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading): EnvironmentReading;
  hasConductingequipmentterminalreading(): boolean;
  clearConductingequipmentterminalreading(): EnvironmentReading;

  getReadingmenv(): commonmodule_commonmodule_pb.ReadingMENV | undefined;
  setReadingmenv(value?: commonmodule_commonmodule_pb.ReadingMENV): EnvironmentReading;
  hasReadingmenv(): boolean;
  clearReadingmenv(): EnvironmentReading;

  getReadingmmet(): commonmodule_commonmodule_pb.ReadingMMET | undefined;
  setReadingmmet(value?: commonmodule_commonmodule_pb.ReadingMMET): EnvironmentReading;
  hasReadingmmet(): boolean;
  clearReadingmmet(): EnvironmentReading;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EnvironmentReading.AsObject;
  static toObject(includeInstance: boolean, msg: EnvironmentReading): EnvironmentReading.AsObject;
  static serializeBinaryToWriter(message: EnvironmentReading, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EnvironmentReading;
  static deserializeBinaryFromReader(message: EnvironmentReading, reader: jspb.BinaryReader): EnvironmentReading;
}

export namespace EnvironmentReading {
  export type AsObject = {
    conductingequipmentterminalreading?: commonmodule_commonmodule_pb.ConductingEquipmentTerminalReading.AsObject,
    readingmenv?: commonmodule_commonmodule_pb.ReadingMENV.AsObject,
    readingmmet?: commonmodule_commonmodule_pb.ReadingMMET.AsObject,
  }
}

export class EnvironmentReadingProfile extends jspb.Message {
  getReadingmessageinfo(): commonmodule_commonmodule_pb.ReadingMessageInfo | undefined;
  setReadingmessageinfo(value?: commonmodule_commonmodule_pb.ReadingMessageInfo): EnvironmentReadingProfile;
  hasReadingmessageinfo(): boolean;
  clearReadingmessageinfo(): EnvironmentReadingProfile;

  getSensor(): commonmodule_commonmodule_pb.Sensor | undefined;
  setSensor(value?: commonmodule_commonmodule_pb.Sensor): EnvironmentReadingProfile;
  hasSensor(): boolean;
  clearSensor(): EnvironmentReadingProfile;

  getEnvironmentreading(): EnvironmentReading | undefined;
  setEnvironmentreading(value?: EnvironmentReading): EnvironmentReadingProfile;
  hasEnvironmentreading(): boolean;
  clearEnvironmentreading(): EnvironmentReadingProfile;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EnvironmentReadingProfile.AsObject;
  static toObject(includeInstance: boolean, msg: EnvironmentReadingProfile): EnvironmentReadingProfile.AsObject;
  static serializeBinaryToWriter(message: EnvironmentReadingProfile, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EnvironmentReadingProfile;
  static deserializeBinaryFromReader(message: EnvironmentReadingProfile, reader: jspb.BinaryReader): EnvironmentReadingProfile;
}

export namespace EnvironmentReadingProfile {
  export type AsObject = {
    readingmessageinfo?: commonmodule_commonmodule_pb.ReadingMessageInfo.AsObject,
    sensor?: commonmodule_commonmodule_pb.Sensor.AsObject,
    environmentreading?: EnvironmentReading.AsObject,
  }
}

