import { Module } from "@nestjs/common";
import { UtilityService } from "./services/utility.service";


@Module({
  imports: [],
  providers: [UtilityService],
  exports: [UtilityService],
  
})
export class SharedModule {}