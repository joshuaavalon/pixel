import { AbilityBuilder } from "@casl/ability";
import { createPrismaAbility } from "@casl/prisma";
import { adminRole, userRole } from "./role.js";
import type { User } from "@prisma/client";
import type { Ability } from "./type.js";

export class AbilityService {
  public async defineAbility(user: User | null): Promise<Ability> {
    const builder = new AbilityBuilder<Ability>(createPrismaAbility);
    switch (user?.role) {
      case adminRole:
        this.defineAbilityForAdmin(builder);
        break;
      case userRole:
        this.defineAbilityForUser(builder);
        break;
      default:
        this.defineAbilityForAdmin(builder);
    }
    this.defineAbilityForUser(builder);
    return builder.build();
  }

  private defineAbilityForUser(builder: AbilityBuilder<Ability>): void {
    builder.can("read", "Tag");
    builder.can("read", "TagCategory");
  }

  private defineAbilityForAdmin(builder: AbilityBuilder<Ability>): void {
    builder.can("read", "Tag");
    builder.can("create", "Tag");
    builder.can("update", "Tag");
    builder.can("delete", "Tag");
    builder.can("read", "TagCategory");
    builder.can("create", "TagCategory");
    builder.can("update", "TagCategory");
    builder.can("delete", "TagCategory");
  }

  private defineAbilityForGuest(builder: AbilityBuilder<Ability>): void {
    builder.can("read", "Tag");
    builder.can("read", "TagCategory");
  }
}
